import { NgModule } from '@angular/core';
import { provideHttpClient, withFetch, withInterceptorsFromDi } from '@angular/common/http';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { RootComponent } from './content/index';
import { AppModule } from './app.module';
import { serverRoutes } from './app.routes.server';

@NgModule({
  imports: [AppModule],
  providers: [
    provideHttpClient(withFetch(), withInterceptorsFromDi()),
    provideServerRendering(withRoutes(serverRoutes)),
  ],
  bootstrap: [RootComponent],
})
export class AppServerModule {}
