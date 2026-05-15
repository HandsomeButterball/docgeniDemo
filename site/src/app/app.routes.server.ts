import { RenderMode, ServerRoute } from '@angular/ssr';

/**
 * 文档站全路由服务端渲染，便于爬虫获取完整 HTML。
 * 若更偏向构建期静态页面，可改为 RenderMode.Prerender。
 */
export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Server,
  },
];
