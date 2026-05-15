#!/usr/bin/env node
/**
 * Wiki → Docgeni docs 同步（打平树形 JSON，按 parent 链还原目录）
 *
 * 用法:
 *   node scripts/wiki-sync.mjs
 *   node scripts/wiki-sync.mjs --source ./scripts/wiki-mock-data.json --out ./docs
 *   node scripts/wiki-sync.mjs --clean
 *
 * 环境变量:
 *   WIKI_SYNC_SOURCE  默认 scripts/wiki-mock-data.json（相对项目根）
 *   WIKI_SYNC_OUT     默认 docs（写入 docs/zh-cn/...、docs/en-us/...）
 *
 * 约定:
 *   - 数据中需存在 path 为 zh-cn / en-us 的根节点（通常 hidden 文件夹），用于判定语言与输出子目录。
 *   - 自语言根以下的各层 path 片段拼接为相对路径（含文件名段），生成 <locale>/<segment>/.../<leaf>.md。
 *   - 不读取 slug、title；front matter 中 title 取自 name。
 *   - front matter 的 path 仅为当前页在 Docgeni 中的「末段路由名」（与 Wiki 节点 path 一致），勿写从根拼起的全路径，否则会与目录路由重复拼接。
 *   - 若某页在 Wiki 下有可见子页面：正文写入「…/末段/index.md」，子页在「…/末段/子path.md」，避免与同名目录冲突导致侧栏层级错乱。
 *   - Wiki 中 hidden 的文件夹（且有可见子文档）：生成「…/文件夹 path/index.md」，title 用 Wiki 的 name、path 用文件夹片段（与 ngx-gantt 的 docs/zh-cn/guides/index.md 一致）；正文留空，使 Docgeni 不把该入口写入侧栏（navs-builder 对 isEntry 且 output 为空的 index 会 continue），顶部频道标题仍来自该文件。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const LOCALE_PATHS = new Set(['zh-cn', 'en-us']);

/** 单段 path：不允许含路径分隔符、控制字符或 `..`（支持中文等 Wiki 短名） */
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
      console.log(`Wiki sync → Docgeni markdown（按语言目录树）

  --source <file>   Wiki 导出 JSON（默认 scripts/wiki-mock-data.json）
  --out <dir>       输出根目录（默认 docs），页面写入 <dir>/zh-cn/... 与 <dir>/en-us/...
  --clean           删除 <dir>/zh-cn、<dir>/en-us 下全部 .md 后再写入（勿与手写文档混放）

环境变量 WIKI_SYNC_SOURCE、WIKI_SYNC_OUT 与上面等价。`);
      process.exit(0);
    }
  }
  return { source, outDir, clean };
}

/** 自 outDir 起的 POSIX 相对路径，防目录穿越 */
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

/** YAML 标量用双引号转义 */
function yamlDoubleQuoted(s) {
  if (s == null) {
    return '""';
  }
  const escaped = String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n');
  return `"${escaped}"`;
}

/** @param {{ name?: string, description?: string, order?: number, path?: string, hidden?: boolean }} page */
/** @param {string} pathMetaLeaf Docgeni 路由末段，如 overview / getting-started / guide（非全路径） */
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
  if (page.hidden === true) {
    lines.push(`hidden: true`);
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

/**
 * @param {Record<string, any>} page
 * @param {Map<string, any>} byId
 * @returns {any[]}
 */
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

/**
 * @returns {{ localeKey: string, segments: string[] } | null}
 */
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

function main() {
  const { source, outDir, clean } = parseArgs(process.argv);

  if (!fs.existsSync(source)) {
    console.error(`找不到数据源: ${source}`);
    process.exit(1);
  }

  const raw = fs.readFileSync(source, 'utf8');
  /** @type {{ pages?: unknown[], fetchedAt?: string }} */
  const data = JSON.parse(raw);
  const pages = Array.isArray(data.pages) ? data.pages : [];

  /** @type {Map<string, any>} */
  const byId = new Map();
  for (const p of pages) {
    if (p && typeof p === 'object' && p.id != null) {
      byId.set(String(p.id), p);
    }
  }

  /** 某节点是否存在可见子页面（有子则需用 index.md 承载父页，避免与同名目录冲突） */
  const parentIdsWithVisibleChildren = new Set();
  for (const p of pages) {
    if (p && typeof p === 'object' && p.hidden !== true && p.parent_id != null) {
      parentIdsWithVisibleChildren.add(String(p.parent_id));
    }
  }

  if (clean) {
    for (const loc of LOCALE_PATHS) {
      rmMarkdownUnder(path.join(outDir, loc));
    }
    console.log(`已清理 ${path.relative(ROOT, outDir)} 下 zh-cn、en-us 中的 .md`);
  }

  let written = 0;
  let skippedHidden = 0;
  let skippedNoPath = 0;
  let skippedNoLocale = 0;
  const usedRoutes = new Set();

  for (const page of pages) {
    if (!page || typeof page !== 'object') {
      continue;
    }
    if (page.hidden === true) {
      skippedHidden++;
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
    const docRel = hasVisibleChildren
      ? assertSafeDocRel(path.posix.join(localeKey, routeUnderLocale, 'index.md'))
      : assertSafeDocRel(path.posix.join(localeKey, `${routeUnderLocale}.md`));
    if (usedRoutes.has(docRel)) {
      console.warn('路由重复，后写覆盖:', docRel, 'id=', page.id);
    }
    usedRoutes.add(docRel);

    const body =
      typeof page.bodyMarkdown === 'string'
        ? page.bodyMarkdown
        : typeof page.body === 'string'
          ? page.body
          : '_（无正文）_\n';

    const absPath = path.join(outDir, ...docRel.split('/'));
    fs.mkdirSync(path.dirname(absPath), { recursive: true });

    const fm = buildFrontMatter(page, pathMetaLeaf);
    const metaComment = `<!-- wikiSync: id=${page.id} locale=${localeKey} route=${routeUnderLocale} -->\n`;
    fs.writeFileSync(absPath, `${fm}\n${metaComment}${body.endsWith('\n') ? body : `${body}\n`}`, 'utf8');
    written++;
    console.log(`写入 ${path.relative(ROOT, absPath)}`);
  }

  /** hidden 文件夹：写 index.md 用中文 name 作为 Docgeni 目录/顶层菜单标题 */
  let folderIndexWritten = 0;
  const emittedCategoryIndex = new Set();
  for (const folder of pages) {
    if (!folder || typeof folder !== 'object' || folder.hidden !== true) {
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
    let seg;
    try {
      seg = assertSafeSegment(folder.path, folder.id);
    } catch {
      continue;
    }
    const chain = chainRootToLeaf(folder, byId);
    const resolved = resolveLocaleAndSegments(chain);
    if (!resolved) {
      continue;
    }
    const { localeKey } = resolved;
    const docRel = assertSafeDocRel(path.posix.join(localeKey, seg, 'index.md'));
    if (usedRoutes.has(docRel) || emittedCategoryIndex.has(docRel)) {
      continue;
    }
    emittedCategoryIndex.add(docRel);
    usedRoutes.add(docRel);

    const absPath = path.join(outDir, ...docRel.split('/'));
    fs.mkdirSync(path.dirname(absPath), { recursive: true });
    const fm = buildFrontMatter(
      {
        name: folder.name,
        description: folder.description,
        order: typeof folder.order === 'number' && !Number.isNaN(folder.order) ? folder.order : undefined,
      },
      seg,
    );
    /** 勿写正文/HTML 注释：有正文则 compiled output 非空，入口会出现在侧栏，与顶部频道标题重复（见 ngx-gantt guides/index.md）。 */
    fs.writeFileSync(absPath, fm, 'utf8');
    folderIndexWritten++;
    console.log(`写入分类索引 ${path.relative(ROOT, absPath)}`);
  }

  console.log(
    `\n完成: 写入 ${written} 个页面, 分类索引 ${folderIndexWritten}; 跳过 hidden=${skippedHidden}, 无 path=${skippedNoPath}, 无语言根=${skippedNoLocale}。数据源: ${path.relative(ROOT, source)}`,
  );
  if (data.fetchedAt) {
    console.log(`模拟抓取时间 fetchedAt: ${data.fetchedAt}`);
  }
  console.log('\n下一步: npm run build:docs');
}

main();
