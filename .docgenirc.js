/**
 * @type {import('@docgeni/core').DocgeniConfig}
 */
module.exports = {
  mode: 'full',
  title: 'Nexus',
  description: '',
  docsDir: 'docs',
  /** 使用根目录 angular.json 中的项目，便于配置 SSR（见 docgeni-site） */
  siteProjectName: 'docgeni-site',
  navs: [null],
  libs: [],
  locales: [
    {
      key: 'zh-cn',
      name: '中文',
    },
    {
      key: 'en-us',
      name: 'English',
    },
  ],
  defaultLocale: 'zh-cn',
};
