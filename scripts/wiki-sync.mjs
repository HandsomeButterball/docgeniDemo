#!/usr/bin/env node
/**
 * Wiki 打平 JSON → Docgeni Markdown（与 vitePressDemo 同源树逻辑）
 *
 * - 语言根 path 为 zh-cn / en-us；输出 docs/zh-cn/...、docs/en-us/...
 * - 不依赖 API hidden：type 1/2 + 有无正文推断文件夹；文件夹写 …/index.md（front matter 带 hidden）
 * - 分组与同名文档合并（如 CLI 文件夹 + intro）→ reference/cli/index.md，无 intro 子路径
 * - 顶栏频道：user-manual、reference（Docgeni 原生 Channel，非 VitePress 下拉）
 *
 *   node scripts/wiki-sync.mjs [--clean]
 * 环境变量: WIKI_SYNC_SOURCE、WIKI_SYNC_OUT
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const LOCALE_PATHS = new Set(['zh-cn', 'en-us']);

function assertSafeSegment(seg, pageId) {
  const s = String(seg).trim();
  if (!s || s === '.' || s === '..') {
    throw new Error(`非法或空的 path 片段（页面 id=${pageId ?? 'unknown'}）`);
  }
  if (/[\\/]/.test(s) || /[\x00-\x1f]/.test(s) || s.includes('..')) {
    throw new Error(`path 片段含非法字符: ${JSON.stringify(s)}（id=${pageId ?? 'unknown'}）`);
  }
  return s;
}

function parseArgs(argv) {
  let source = process.env.WIKI_SYNC_SOURCE || path.join(ROOT, 'scripts', 'wiki-mock-data.json');
  let outDir = process.env.WIKI_SYNC_OUT || path.join(ROOT, 'docs');
  let clean = false;
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--source' && argv[i + 1]) {
      source = path.resolve(ROOT, argv[++i]);
    } else if (a === '--out' && argv[i + 1]) {
      outDir = path.resolve(ROOT, argv[++i]);
    } else if (a === '--clean') {
      clean = true;
    } else if (a === '--help' || a === '-h') {
      console.log(`Wiki sync → Docgeni markdown

  --source <file>   Wiki JSON（默认 scripts/wiki-mock-data.json）
  --out <dir>       默认 docs；写入 <dir>/zh-cn/... 与 <dir>/en-us/...
  --clean           删除 zh-cn、en-us 下全部 .md 后再写入

环境变量 WIKI_SYNC_SOURCE、WIKI_SYNC_OUT`);
      process.exit(0);
    }
  }
  return { source, outDir, clean };
}

function assertSafeDocRel(relPosix) {
  const normalized = path.normalize(relPosix).replace(/^(\.\.(\/|\\|$))+/, '').replace(/\\/g, '/');
  if (normalized.startsWith('..') || path.isAbsolute(normalized)) {
    throw new Error(`非法文档相对路径: ${relPosix}`);
  }
  if (/[\x00-\x1f]/.test(normalized)) {
    throw new Error(`非法字符: ${relPosix}`);
  }
  return normalized;
}

function wikiOutputDocRel(localeKey, routeUnderLocale, hasVisibleChildren) {
  return hasVisibleChildren
    ? assertSafeDocRel(path.posix.join(localeKey, routeUnderLocale, 'index.md'))
    : assertSafeDocRel(path.posix.join(localeKey, `${routeUnderLocale}.md`));
}

function yamlDoubleQuoted(s) {
  if (s == null) {
    return '""';
  }
  const escaped = String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n');
  return `"${escaped}"`;
}

/** @param {{ name?: string, description?: string, order?: number, isFolder?: boolean }} page */
function buildFrontMatter(page, pathMetaLeaf) {
  const lines = ['---'];
  const title = typeof page.name === 'string' && page.name.trim() ? page.name.trim() : page.path || 'Untitled';
  lines.push(`title: ${yamlDoubleQuoted(title)}`);
  if (page.description) {
    lines.push(`description: ${yamlDoubleQuoted(page.description)}`);
  }
  if (typeof page.order === 'number' && !Number.isNaN(page.order)) {
    lines.push(`order: ${page.order}`);
  }
  if (pathMetaLeaf) {
    lines.push(`path: ${yamlDoubleQuoted(pathMetaLeaf)}`);
  }
  if (page.isFolder === true) {
    lines.push('hidden: true');
  }
  lines.push('---');
  return lines.join('\n') + '\n';
}

function rmMarkdownUnder(dir) {
  if (!fs.existsSync(dir)) {
    return;
  }
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const ent of entries) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      rmMarkdownUnder(full);
      try {
        fs.rmdirSync(full);
      } catch {
        /* 非空目录保留 */
      }
    } else if (ent.isFile() && ent.name.endsWith('.md')) {
      fs.unlinkSync(full);
    }
  }
}

function chainRootToLeaf(page, byId) {
  const up = [];
  let cur = page;
  const seen = new Set();
  while (cur && typeof cur === 'object' && cur.id != null && !seen.has(cur.id)) {
    seen.add(cur.id);
    up.push(cur);
    const pid = cur.parent_id;
    cur = pid != null && byId.has(pid) ? byId.get(pid) : null;
  }
  return up.reverse();
}

function resolveLocaleAndSegments(chain) {
  let localeIdx = -1;
  for (let i = 0; i < chain.length; i++) {
    const p = chain[i];
    const seg = typeof p?.path === 'string' ? p.path.trim() : '';
    if (LOCALE_PATHS.has(seg)) {
      localeIdx = i;
      break;
    }
  }
  if (localeIdx < 0) {
    return null;
  }
  const localeKey = chain[localeIdx].path.trim();
  const rest = chain.slice(localeIdx + 1);
  const segments = rest.map((p) => (typeof p.path === 'string' ? p.path.trim() : ''));
  return { localeKey, segments };
}

function slugFromWikiName(name) {
  if (name == null || !String(name).trim()) {
    return 'page';
  }
  const paren = String(name).match(/\(([^)]+)\)/);
  if (paren?.[1]) {
    return paren[1]
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '');
  }
  return String(name)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9\u4e00-\u9fff-]/g, '');
}

function normalizeWikiPage(raw) {
  if (!raw || typeof raw !== 'object') {
    return null;
  }
  const id = raw.id ?? raw._id;
  if (id == null) {
    return null;
  }
  const order =
    typeof raw.order === 'number' && !Number.isNaN(raw.order)
      ? raw.order
      : typeof raw.position === 'number' && !Number.isNaN(raw.position)
        ? raw.position
        : undefined;
  let pathKey = typeof raw.path === 'string' && raw.path.trim() ? raw.path.trim() : '';
  if (!pathKey) {
    pathKey = slugFromWikiName(raw.name);
  }
  const type = raw.type ?? raw.page_type ?? raw.pageType;
  return {
    ...raw,
    id: String(id),
    path: pathKey,
    ...(type !== undefined && type !== null ? { type } : {}),
    ...(order !== undefined ? { order } : {}),
    parent_id: raw.parent_id ?? null,
    parent_ids: Array.isArray(raw.parent_ids) ? raw.parent_ids : [],
  };
}

function wikiPageBody(page) {
  const v =
    page?.bodyMarkdown ?? page?.body ?? page?.content ?? page?.markdown ?? page?.body_markdown ?? '';
  return typeof v === 'string' ? v.trim() : '';
}

function isLocaleRootPage(page) {
  const pathKey = String(page?.path ?? '').trim();
  if (!LOCALE_PATHS.has(pathKey)) {
    return false;
  }
  return page.parent_id == null || page.parent_id === '';
}

function wikiTypeIsFolder(type) {
  return type === 2 || type === '2' || type === 'folder';
}

function wikiTypeIsDocument(type) {
  return type === 1 || type === '1' || type === 'page' || type === 'document';
}

function enrichWikiPages(pages) {
  const childCount = new Map();
  for (const p of pages) {
    if (p.parent_id != null && String(p.parent_id)) {
      const pid = String(p.parent_id);
      childCount.set(pid, (childCount.get(pid) || 0) + 1);
    }
  }
  for (const p of pages) {
    const hasKids = (childCount.get(String(p.id)) || 0) > 0;
    const body = wikiPageBody(p);
    const localeRoot = isLocaleRootPage(p);
    const type = p.type;
    let isFolder = false;
    if (localeRoot) {
      isFolder = true;
    } else if (wikiTypeIsFolder(type)) {
      isFolder = true;
    } else if (wikiTypeIsDocument(type) && body) {
      isFolder = false;
    } else if (hasKids && !body) {
      isFolder = true;
    } else if (p.hidden === true) {
      isFolder = true;
    }
    p.isFolder = isFolder;
  }
  return pages;
}

function normalizeWikiPages(rawPages) {
  const out = [];
  for (const p of rawPages) {
    const n = normalizeWikiPage(p);
    if (n) {
      out.push(n);
    }
  }
  return enrichWikiPages(out);
}

function isWikiFolder(page) {
  return page?.isFolder === true;
}

function isWikiDocument(page) {
  return Boolean(page && !isWikiFolder(page));
}

function normalizeWikiDisplayName(name) {
  return String(name ?? '')
    .trim()
    .toLowerCase();
}

function wikiNamesEqual(a, b) {
  return normalizeWikiDisplayName(a?.name ?? a) === normalizeWikiDisplayName(b?.name ?? b);
}

function getTreeChildNodes(pages, parentId, parentIdsWithVisibleChildren) {
  return pages
    .filter((p) => p && String(p.parent_id) === String(parentId))
    .filter((p) => isWikiDocument(p) || parentIdsWithVisibleChildren.has(String(p.id)))
    .sort((a, b) => {
      const oa = typeof a.order === 'number' && !Number.isNaN(a.order) ? a.order : Number.MAX_SAFE_INTEGER;
      const ob = typeof b.order === 'number' && !Number.isNaN(b.order) ? b.order : Number.MAX_SAFE_INTEGER;
      if (oa !== ob) {
        return oa - ob;
      }
      return String(a.path || '').localeCompare(String(b.path || ''));
    });
}

function findSameNamePageUnderFolder(folder, pages, parentIdsWithVisibleChildren) {
  const nodes = getTreeChildNodes(pages, folder.id, parentIdsWithVisibleChildren);
  for (const n of nodes) {
    if (!parentIdsWithVisibleChildren.has(String(n.id)) && wikiNamesEqual(n, folder)) {
      return n;
    }
  }
  return null;
}

function buildFoldedPageIds(pages, parentIdsWithVisibleChildren) {
  const folded = new Set();
  for (const folder of pages) {
    if (!folder || !isWikiFolder(folder)) {
      continue;
    }
    if (!parentIdsWithVisibleChildren.has(String(folder.id))) {
      continue;
    }
    const same = findSameNamePageUnderFolder(folder, pages, parentIdsWithVisibleChildren);
    if (same) {
      folded.add(String(same.id));
    }
  }
  return folded;
}

function main() {
  const { source, outDir, clean } = parseArgs(process.argv);

  if (!fs.existsSync(source)) {
    console.error(`找不到数据源: ${source}`);
    process.exit(1);
  }

  const raw = fs.readFileSync(source, 'utf8');
  /** @type {{ pages?: unknown[], fetchedAt?: string }} */
  const data = JSON.parse(raw);
  const pages = normalizeWikiPages(Array.isArray(data.pages) ? data.pages : []);

  const byId = new Map();
  for (const p of pages) {
    byId.set(String(p.id), p);
  }

  const parentIdsWithVisibleChildren = new Set();
  for (const p of pages) {
    if (p && typeof p === 'object' && isWikiDocument(p) && p.parent_id != null) {
      let cur = String(p.parent_id);
      const seen = new Set();
      while (cur && !seen.has(cur)) {
        seen.add(cur);
        parentIdsWithVisibleChildren.add(cur);
        const parent = byId.get(cur);
        cur = parent?.parent_id != null ? String(parent.parent_id) : '';
      }
    }
  }

  if (clean) {
    for (const loc of LOCALE_PATHS) {
      rmMarkdownUnder(path.join(outDir, loc));
    }
    console.log(`已清理 ${path.relative(ROOT, outDir)} 下 zh-cn、en-us 中的 .md`);
  }

  const foldedPageIds = buildFoldedPageIds(pages, parentIdsWithVisibleChildren);

  let written = 0;
  let skippedFolder = 0;
  let skippedFolded = 0;
  let skippedNoPath = 0;
  let skippedNoLocale = 0;
  const usedRoutes = new Set();

  for (const page of pages) {
    if (!page || typeof page !== 'object') {
      continue;
    }
    if (isWikiFolder(page)) {
      skippedFolder++;
      continue;
    }
    if (foldedPageIds.has(String(page.id))) {
      const chainFold = chainRootToLeaf(page, byId);
      const resolvedFold = resolveLocaleAndSegments(chainFold);
      if (resolvedFold) {
        const routeFold = resolvedFold.segments
          .map((s) => assertSafeSegment(s, page.id))
          .join('/');
        const staleRel = wikiOutputDocRel(
          resolvedFold.localeKey,
          routeFold,
          parentIdsWithVisibleChildren.has(String(page.id)),
        );
        const stalePath = path.join(outDir, ...staleRel.split('/'));
        if (fs.existsSync(stalePath)) {
          fs.unlinkSync(stalePath);
          console.log(`删除已合并到分组 index 的旧页 ${path.relative(ROOT, stalePath)}`);
        }
      }
      skippedFolded++;
      continue;
    }
    if (typeof page.path !== 'string' || !page.path.trim()) {
      console.warn('跳过无 path 的条目', page.id ?? '');
      skippedNoPath++;
      continue;
    }

    const chain = chainRootToLeaf(page, byId);
    const resolved = resolveLocaleAndSegments(chain);
    if (!resolved) {
      console.warn('跳过无法归属 zh-cn / en-us 的条目', page.id ?? '', page.path);
      skippedNoLocale++;
      continue;
    }

    const { localeKey, segments } = resolved;
    let safeSegments;
    try {
      safeSegments = segments.map((s) => assertSafeSegment(s, page.id));
    } catch (e) {
      console.warn(String(e.message || e));
      continue;
    }

    const routeUnderLocale = safeSegments.join('/');
    const pathMetaLeaf = safeSegments[safeSegments.length - 1];
    const hasVisibleChildren = parentIdsWithVisibleChildren.has(String(page.id));
    const docRel = wikiOutputDocRel(localeKey, routeUnderLocale, hasVisibleChildren);
    if (usedRoutes.has(docRel)) {
      console.warn('路由重复，后写覆盖:', docRel, 'id=', page.id);
    }
    usedRoutes.add(docRel);

    const bodyRaw = wikiPageBody(page);
    const body = bodyRaw || (localeKey === 'zh-cn' ? '_（无正文）_\n' : '_（No content）_\n');

    const absPath = path.join(outDir, ...docRel.split('/'));
    fs.mkdirSync(path.dirname(absPath), { recursive: true });

    const fm = buildFrontMatter(page, pathMetaLeaf);
    const metaComment = `<!-- wikiSync: id=${page.id} locale=${localeKey} route=${routeUnderLocale} -->\n`;
    fs.writeFileSync(absPath, `${fm}\n${metaComment}${body.endsWith('\n') ? body : `${body}\n`}`, 'utf8');
    written++;
    console.log(`写入 ${path.relative(ROOT, absPath)}`);
  }

  let folderIndexWritten = 0;
  const emittedCategoryIndex = new Set();
  for (const folder of pages) {
    if (!folder || typeof folder !== 'object' || !isWikiFolder(folder)) {
      continue;
    }
    if (typeof folder.path !== 'string' || !folder.path.trim()) {
      continue;
    }
    if (LOCALE_PATHS.has(folder.path.trim())) {
      continue;
    }
    if (!parentIdsWithVisibleChildren.has(String(folder.id))) {
      continue;
    }

    const chain = chainRootToLeaf(folder, byId);
    const resolved = resolveLocaleAndSegments(chain);
    if (!resolved) {
      continue;
    }

    const { localeKey, segments } = resolved;
    let safeSegments;
    try {
      safeSegments = segments.map((s) => assertSafeSegment(s, folder.id));
    } catch {
      continue;
    }

    const routeUnderLocale = safeSegments.join('/');
    const docRel = wikiOutputDocRel(localeKey, routeUnderLocale, true);
    if (usedRoutes.has(docRel) || emittedCategoryIndex.has(docRel)) {
      continue;
    }
    emittedCategoryIndex.add(docRel);
    usedRoutes.add(docRel);

    const absPath = path.join(outDir, ...docRel.split('/'));
    fs.mkdirSync(path.dirname(absPath), { recursive: true });
    const pathMetaLeaf = safeSegments[safeSegments.length - 1];
    const sameNamePage = findSameNamePageUnderFolder(folder, pages, parentIdsWithVisibleChildren);

    /** 语言下第一层（user-manual、reference）为 Docgeni 顶栏频道：空 index、勿 hidden，否则频道不进 navs */
    const isTopLevelChannel = safeSegments.length === 1;
    const fmSource = sameNamePage
      ? {
          name: sameNamePage.name,
          description: sameNamePage.description,
          order:
            typeof sameNamePage.order === 'number' && !Number.isNaN(sameNamePage.order)
              ? sameNamePage.order
              : undefined,
          isFolder: false,
        }
      : {
          name: folder.name,
          description: folder.description,
          order:
            typeof folder.order === 'number' && !Number.isNaN(folder.order)
              ? folder.order
              : undefined,
          isFolder: !isTopLevelChannel,
        };

    const fm = buildFrontMatter(fmSource, pathMetaLeaf);
    let indexBody = '';
    if (sameNamePage) {
      const merged = wikiPageBody(sameNamePage) || (localeKey === 'zh-cn' ? '_（无正文）_\n' : '_（No content）_\n');
      const metaComment = `<!-- wikiSync: id=${sameNamePage.id} locale=${localeKey} route=${routeUnderLocale} (merged index) -->\n`;
      indexBody = `\n${metaComment}${merged.endsWith('\n') ? merged : `${merged}\n`}`;
    }
    fs.writeFileSync(absPath, `${fm}${indexBody}`, 'utf8');
    folderIndexWritten++;
    console.log(
      sameNamePage
        ? `写入分组页（合并同名文档） ${path.relative(ROOT, absPath)}`
        : `写入分类索引 ${path.relative(ROOT, absPath)}`,
    );
  }

  console.log(
    `\n完成: 写入 ${written} 个页面, 分类/分组索引 ${folderIndexWritten}; 跳过 folder=${skippedFolder}, folded=${skippedFolded}, 无 path=${skippedNoPath}, 无语言根=${skippedNoLocale}。数据源: ${path.relative(ROOT, source)}`,
  );
  if (data.fetchedAt) {
    console.log(`模拟抓取时间 fetchedAt: ${data.fetchedAt}`);
  }
  console.log('\n下一步: npm run build:docs');
}

main();
