import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ApplicationEventComponent } from './application-event.component';


const routes: Routes = [
  { path: "", redirectTo: "events", pathMatch: "full" },
  {
    path: "events",
    component: ApplicationEventComponent,
    data: { title: "List of applications events" },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ApplicationEventRoutingModule { }
