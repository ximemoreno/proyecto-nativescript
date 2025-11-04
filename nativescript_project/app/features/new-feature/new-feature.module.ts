import { NgModule } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { NewFeatureRoutingModule } from './new-feature-routing.module';
import { CompAComponent } from './components/comp-a/comp-a.component';
import { CompBComponent } from './components/comp-b/comp-b.component';

@NgModule({
  declarations: [CompAComponent, CompBComponent],
  imports: [NativeScriptCommonModule, NewFeatureRoutingModule],
})
export class NewFeatureModule {}