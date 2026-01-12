import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { FormSubmittedComponent } from 'app/content/service-forms/components/application/form-submitted/form-submitted.component';
import { LanguageSelectionComponent } from 'app/language-selection/language-selection.component';
import { LandingPageComponent } from './component/landing-page/landing-page.component';
import { PublicFormsComponent } from './component/public-forms.component';
import { ViewFormEditComponent } from './component/view-edit-form/view-form-edit.component';
import {ViewFormComponent} from './component/view-form/view-form.component'
import { TrackapplicationComponent } from './component/trackapplication/trackapplication.component';


const routes: Routes = [
  { path: "", component:LanguageSelectionComponent },
  { path: "home", component:LandingPageComponent},
  { path: "home/:id", component:LandingPageComponent},
  {
    path: "applicationSubmitted/:id",
    component: FormSubmittedComponent,
    data: { title: "form submitted" },
  },
  {
    path: "forms",
    component: PublicFormsComponent,
    data: { title: "Public Form Services" },
  },
  {
    path: "forms/track",
    component: TrackapplicationComponent,
    data: { title: "Track Application" },
  },
  {
    path: "forms/formsubmit/:form_code/:form_mode/:appId",
    component: ViewFormEditComponent,
    data: { title: "Edit filled Application form" },
  },
  {
    path: "forms/formsubmit/:form_code",
    component: ViewFormComponent,
    data: { title: "Public Submit Form Services" },
  }
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PublicFormsRoutingModule { 

  static declarations = [
    ViewFormComponent
  ];

}
