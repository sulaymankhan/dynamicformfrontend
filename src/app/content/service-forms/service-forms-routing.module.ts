import { SubmittedApplicationComponent } from './components/submitted-application/submitted-application.component';
import { SubmittedApplicationsComponent } from './components/submitted-applications/submitted-applications/submitted-applications.component';
import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { AddFormComponent } from "./components/add/add.component";
import { EditFormComponent } from "./components/edit/edit.component";
import { AddFieldComponent } from "./components/field/add/add.component";
import { EditFieldComponent } from "./components/field/edit/edit.component";
import { ListFormComponent } from "./components/list/list.component";
import { DesignFormComponent } from "./components/field/design/design.component";
import { AddApplicationFormComponent } from "./components/application/add/add.component";
import { EditApplicationFormComponent } from "./components/application/edit/edit.component";
import { ApplicationFormComponent } from "./components/layouts/application-form/application-form.component";
import { ApplicationFieldComponent } from "./components/layouts/application-field/application-field.component";
import { ViewFormComponent } from "./components/field/view/view.component";
import { FormSubmittedComponent } from './components/application/form-submitted/form-submitted.component';
import { ProcessFormComponent } from './components/processes/components/layouts/form/form.component';
import { EditProcessComponent } from './components/processes/components/edit/edit.component';
import { ListProcessesComponent } from './components/processes/components/list/list.component';
import { AddProcessComponent } from './components/processes/components/add/add.component';
import { CountryProvinceComponent } from './components/layouts/country-province/country-province.component';
const routes: Routes = [
  // Module is lazy loaded, see app-routing.module.ts
  { path: "", redirectTo: "list", pathMatch: "full" },
  {
    path: "list",
    component: ListFormComponent,
    data: { title: "List of Forms" },
  },
  {
    path: ":serId/list",
    component: ListFormComponent,
    data: { title: "List of Forms" },
  },
  {
    path: "application/:formId",
    component: AddApplicationFormComponent,
    data: { title: "Add application form" },
  },
 
  {
    path: "applications/:formId",
    component: SubmittedApplicationsComponent,
    data: { title: "submitted applications" },
  },
  {
    path: "submitted_application/:appId",
    component: SubmittedApplicationComponent,
    data: { title: "Submitted Single Application" },
  },
  {
    path: ":serId/design/:formId",
    component: DesignFormComponent,
    data: { title: "Design a form" },
  },

  // Fallback when no prior route is matched
  { path: "**", redirectTo: "", pathMatch: "full" },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ServiceFormsRoutingModule {
  static declarations = [
    ListFormComponent,
    AddFormComponent,
    EditFormComponent,
    AddFieldComponent,
    EditFieldComponent,
    AddApplicationFormComponent,
    EditApplicationFormComponent,
    DesignFormComponent,
    
    ViewFormComponent,
  
    SubmittedApplicationsComponent,
   
    EditProcessComponent,
    ListProcessesComponent,
    AddProcessComponent,
    
  ];
}