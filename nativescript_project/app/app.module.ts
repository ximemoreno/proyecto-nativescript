import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptModule } from '@nativescript/angular';
import { AppComponent } from './app.component';
import { NativeScriptRouterModule } from '@nativescript/angular';
import { Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: '/new-feature/a', pathMatch: 'full' },
  { path: 'new-feature', loadChildren: () => import('./features/new-feature/new-feature.module').then(m => m.NewFeatureModule) }
];

@NgModule({
  declarations: [AppComponent],
  imports: [NativeScriptModule, NativeScriptRouterModule.forRoot(routes)],
  bootstrap: [AppComponent],
  schemas: [NO_ERRORS_SCHEMA]
})
export class AppModule {}