import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";

import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { TranslateModule } from "@ngx-translate/core";
import { PerfectScrollbarModule } from "ngx-perfect-scrollbar";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { NgSelectModule } from "@ng-select/ng-select";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { LazyLoadImageModule } from "ng-lazyload-image";
import { BsDropdownModule } from "ngx-bootstrap/dropdown";

//COMPONENTS
import { NavbarComponent } from "./navbar/navbar.component";

import { PageHeaderComponent } from "./page-header/page-header.component";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { BreadcrumComponent } from "./breadcrum/breadcrum.component";
import { IconComponent } from "./icon/icon.component";
import { LoaderComponent } from "./loader/loader.component";
import { ContextMenuComponent } from "./context-menu/context-menu.component";
import { NavLinkComponent } from "./nav-link/nav-link.component";
//DIRECTIVES
import { ToggleFullscreenDirective } from "./directives/toggle-fullscreen.directive";
import { SidebarDirective } from "./directives/sidebar.directive";
import { SidebarLinkDirective } from "./directives/sidebarlink.directive";
import { SidebarListDirective } from "./directives/sidebarlist.directive";
import { SidebarAnchorToggleDirective } from "./directives/sidebaranchortoggle.directive";
import { SidebarToggleDirective } from "./directives/sidebartoggle.directive";
import { CamelCasePipe } from "./pipes/camel-case.pipe";
import { ApplicationFormComponent } from '../content/service-forms/components/layouts/application-form/application-form.component';
import { ApplicationFieldComponent } from 'app/content/service-forms/components/layouts/application-field/application-field.component';
import { FormSubmittedComponent } from 'app/content/service-forms/components/application/form-submitted/form-submitted.component';
import { LocalDatepicker } from 'app/content/service-forms/components/date/local-datepicker/local-datepicker';
import { GregorianDatepicker } from 'app/content/service-forms/components/date/gregorian-datepicker/gregorian-datepicker';
import { DropzoneModule } from 'ngx-dropzone-wrapper';
import { CountryProvinceComponent } from '../content/service-forms/components/layouts/country-province/country-province.component';
import { MultipleCheckboxesComponent } from '../content/service-forms/components/multiple-checkboxes/multiple-checkboxes.component';
import { ImageCropperModule } from 'ngx-image-cropper';
import { CenterAppointmentComponent } from '../content/service-forms/components/layouts/center-appointment/center-appointment.component';

@NgModule({
  exports: [
    CommonModule,
    NavbarComponent,
    PageHeaderComponent,
    SidebarComponent,
    BreadcrumComponent,
    IconComponent,
    LoaderComponent,
    ContextMenuComponent,
    NavLinkComponent,
    ToggleFullscreenDirective,
    SidebarDirective,
    NgbModule,
    TranslateModule,
    FontAwesomeModule,
    FormsModule,
    ReactiveFormsModule,
    NgSelectModule,
    LazyLoadImageModule,
    BsDropdownModule,
    CamelCasePipe,
    ApplicationFormComponent,
    ApplicationFieldComponent,
    FormSubmittedComponent,
    LocalDatepicker,
   
    GregorianDatepicker,
    DropzoneModule,
    CountryProvinceComponent,
    MultipleCheckboxesComponent,
    CenterAppointmentComponent
    
  ],
  imports: [
    RouterModule,
    CommonModule,
    NgbModule,
    ImageCropperModule,
    FormsModule,
    ReactiveFormsModule,
    TranslateModule,
    PerfectScrollbarModule,
    FontAwesomeModule,
    NgSelectModule,
    LazyLoadImageModule,
    BsDropdownModule,
    DropzoneModule
  ],
  declarations: [
    ApplicationFormComponent,
    ApplicationFieldComponent,
    FormSubmittedComponent,
    LocalDatepicker,
    CountryProvinceComponent,
    MultipleCheckboxesComponent,
    GregorianDatepicker,
    NavbarComponent,
    PageHeaderComponent,
    SidebarComponent,
    BreadcrumComponent,
    IconComponent,
    LoaderComponent,
    ContextMenuComponent,
    NavLinkComponent,
    ToggleFullscreenDirective,
    SidebarDirective,
    SidebarLinkDirective,
    SidebarListDirective,
    SidebarAnchorToggleDirective,
    SidebarToggleDirective,
    CamelCasePipe,
    CenterAppointmentComponent
  ],
})
export class SharedModule {}
