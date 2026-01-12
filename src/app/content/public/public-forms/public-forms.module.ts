import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PublicFormsRoutingModule } from './public-forms-routing.module';
import { HeaderComponent } from './component/header/header/header.component';
import { ViewFormComponent } from './component/view-form/view-form.component';
import { SharedModule } from '../../../shared/shared.module';
import { DropzoneModule } from "ngx-dropzone-wrapper";
import { ArchwizardModule } from "angular-archwizard";
import { DragDropModule } from "@angular/cdk/drag-drop";
import { NgxSpinnerModule } from "ngx-spinner";
import { LandingPageComponent } from './component/landing-page/landing-page.component';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { createTranslateLoader } from 'app/app.module';
import { HttpClient } from '@angular/common/http';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { ViewFormEditComponent } from './component/view-edit-form/view-form-edit.component';



@NgModule({
  declarations: [
    ViewFormComponent,
    ViewFormEditComponent,
    LandingPageComponent,
    HeaderComponent],
  imports: [
    SharedModule,
    CommonModule,
    ArchwizardModule,
    DragDropModule,
    PublicFormsRoutingModule,
    NgxSpinnerModule, 
    Ng2SearchPipeModule
  ],
  exports:[
    HeaderComponent
  ]
})
export class PublicFormsModule { }
