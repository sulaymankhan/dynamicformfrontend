import {
  NgModule,
  CUSTOM_ELEMENTS_SCHEMA,
  NO_ERRORS_SCHEMA,
} from "@angular/core";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from "./app-routing.module";
import { SharedModule } from "./shared/shared.module";
import { AuthModule } from "./auth/auth.module";
import { ToastrModule } from "ngx-toastr";
import { HttpClientModule, HttpClient } from "@angular/common/http";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { TranslateHttpLoader } from "@ngx-translate/http-loader";
import { environment } from "environments/environment";
import { BsDropdownModule } from "ngx-bootstrap/dropdown";
import { ModalModule } from "ngx-bootstrap/modal";
import { DragDropModule } from "@angular/cdk/drag-drop";
import { NgxChartsModule }from '@swimlane/ngx-charts';
import {
  PerfectScrollbarModule,
  PERFECT_SCROLLBAR_CONFIG,
  PerfectScrollbarConfigInterface,
} from "ngx-perfect-scrollbar";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";

import { AppComponent } from "./app.component";
import { ContentLayoutComponent } from "./content/layouts/content/content-layout.component";
import { FullLayoutComponent } from "./content/layouts/full/full-layout.component";
import { ErrorPageComponent } from "./content/pages/content-pages/error/error-page.component";
import { NgxSpinnerModule } from "ngx-spinner";

import {
  DropzoneModule,
  DROPZONE_CONFIG,
  DropzoneConfigInterface,
} from "ngx-dropzone-wrapper";
import { AuthenticationGuard, AuthenticationService } from "./core";

import { ImageViewerModule } from "ngx-image-viewer";

import { UserProfileComponent } from './content/pages/content-pages/user-profile/user-profile.component';
import { PublicFormsComponent } from './content/public/public-forms/component/public-forms.component';
import { AngularEditorModule } from '@kolkov/angular-editor';
import { DashboardComponent } from './content/dashboard/super-admin/dashboard.component';
import { AdminDashboardComponent } from "./content/dashboard/admin/admin-dashboard.component"; 
import {NgPipesModule} from 'ngx-pipes';
// import { ImageViewerModule } from '@hallysonh/ngx-imageviewer';
import { RECAPTCHA_V3_SITE_KEY, RecaptchaV3Module , RecaptchaFormsModule} from "ng-recaptcha";
import { LanguageSelectionComponent } from './language-selection/language-selection.component';
import { PublicLayoutComponent } from "./content/layouts/public/public-layout.component";
import { PublicnavbarComponent } from "./shared/publicnavbar/publicnavbar.component";
import { ListComponent } from './content/roles/components/list/list.component';
import { EditComponent } from './content/roles/components/edit/edit.component';
import { NgxDatatableModule } from "@swimlane/ngx-datatable";
import { TrackapplicationComponent } from "./content/public/public-forms/component/trackapplication/trackapplication.component";


/**
 * DropZone Default Configuration
 **/
const defaultDropZoneConfiguration: DropzoneConfigInterface = {
  url: `${environment.serverUrl}/files/uploadFile`, // Change this to your upload POST address
  maxFilesize: 50,
 // acceptedFiles:"image/*"
};

const DEFAULT_PERFECT_SCROLLBAR_CONFIG: PerfectScrollbarConfigInterface = {
  suppressScrollX: true,
  wheelPropagation: false,
};

export function createTranslateLoader(http: HttpClient) {
  return new TranslateHttpLoader(http, "./assets/i18n/", ".json");
}

@NgModule({
  declarations: [
    AppComponent,
    FullLayoutComponent,
    PublicLayoutComponent,
    ContentLayoutComponent,
    ErrorPageComponent,
    UserProfileComponent,
    PublicFormsComponent,
    TrackapplicationComponent,
    DashboardComponent,
    AdminDashboardComponent,
    PublicnavbarComponent,
    LanguageSelectionComponent,
    ListComponent,
    EditComponent,    
  ],
  imports: [
    BrowserAnimationsModule,
    NgxChartsModule,
    BrowserModule,
    ModalModule.forRoot(),
    AppRoutingModule,
    SharedModule,
    AuthModule,
    HttpClientModule,
    DropzoneModule,
    FontAwesomeModule,
    ToastrModule.forRoot(),
    BsDropdownModule.forRoot(),
    ImageViewerModule.forRoot(),
    AngularEditorModule,
    NgPipesModule,
    // ImageViewerModule,
    RecaptchaV3Module,
    RecaptchaFormsModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: createTranslateLoader,
        deps: [HttpClient],
      },
    }),
    PerfectScrollbarModule,
    DragDropModule,
    NgxSpinnerModule,
    NgxDatatableModule
  ],
  exports: [FontAwesomeModule],
  providers: [
    ,
    AuthenticationService,
    AuthenticationGuard,
    {
      provide: PERFECT_SCROLLBAR_CONFIG,
      useValue: DEFAULT_PERFECT_SCROLLBAR_CONFIG,
    },
    {
      provide: PERFECT_SCROLLBAR_CONFIG,
      useValue: DEFAULT_PERFECT_SCROLLBAR_CONFIG,
    },
    {
      provide: DROPZONE_CONFIG,
      useValue: defaultDropZoneConfiguration,
    },
    { provide: RECAPTCHA_V3_SITE_KEY, useValue: "6LfMM2saAAAAAMfZ_Ja4-gLVMSZg_dpW-npLL4qh" }
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
  bootstrap: [AppComponent],
})
export class AppModule {}
