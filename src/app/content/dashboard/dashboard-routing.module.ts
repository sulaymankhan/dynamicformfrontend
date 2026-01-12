import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DashboardComponent } from './super-admin/dashboard.component';
import { AdminDashboardComponent } from './admin/admin-dashboard.component';

const routes: Routes = [
  
  {
    path: "dashboard",
    component: DashboardComponent,
    data: { title: "Dashboard of the system" },
  },
  {
    path: "home",
    component: AdminDashboardComponent,
    data: { title: "Dashboard of the system" },
  },
  { path: "", redirectTo: "dashboard", pathMatch: "full" },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
