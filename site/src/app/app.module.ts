import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { DocgeniTemplateModule } from '@docgeni/template';
import { DOCGENI_SITE_PROVIDERS, IMPORT_MODULES, RootComponent } from './content/index';

/** 未使用 provideClientHydration：Docgeni 导航/Logo 等与 SSR 首屏在部分场景下不一致，水合会触发 NG0500/NG0100；SSR 仍由 AppServerModule 提供。 */
@NgModule({
    declarations: [],
    imports: [BrowserModule, BrowserAnimationsModule, DocgeniTemplateModule, RouterModule.forRoot([]), ...IMPORT_MODULES],
    providers: [...DOCGENI_SITE_PROVIDERS],
    bootstrap: [RootComponent],
})
export class AppModule {
    constructor() {}
}
