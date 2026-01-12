
import { Routes, RouterModule } from "@angular/router";
import { ApplicationEventModule } from '../../content/service-forms/components/application/application-event/application-event.module';
import { DashboardModule } from '../../content/dashboard/dashboard.module';
import { DashboardComponent } from "app/content/dashboard/super-admin/dashboard.component";
import { AdminDashboardComponent } from "app/content/dashboard/admin/admin-dashboard.component";

//Route for content layout with sidebar, navbar and footer.

export const FULL_ROUTES: Routes = [
  
  {
    path: "dashboard",
    component: DashboardComponent,
    data: { title: "Super Admin Dahoboard" },
  },

  {
    path: "home",
    component: AdminDashboardComponent,
    data: { title: "Admin Dahoboard" },
  },

  {
    path: "organizations",
    loadChildren: () =>
      import("app/content/organizations/organizations.module").then(
        (m) => m.OrganazationsModule
      ),
  },
  {
    path: "departments",
    loadChildren: () =>
      import("app/content/departments/departments.module").then(
        (m) => m.DepartmentsModule
      ),
  },
  {
    path: "centers",
    loadChildren: () =>
      import("app/content/centers/center.module").then(
        (m) => m.CenterModule
      ),
  },
  {
    path: "services",
    loadChildren: () =>
      import("app/content/department-services/department-services.module").then(
        (m) => m.DepartmentServicesModule
      ),
  },
  {
    path: "forms",
    loadChildren: () =>
      import("app/content/service-forms/service-forms.module").then(
        (m) => m.ServiceFormsModule
      ),
  },
 

  {
    path: "users",
    loadChildren: () =>
      import("app/content/users/users.module").then(
        (m) => m.UsersModule
      ),
  },

  {
    path: "events",
    loadChildren: () =>
      import("app/content/service-forms/components/application/application-event/application-event.module").then(
        (m) => m.ApplicationEventModule
      ),
  },

  {
    path: "roles",
    loadChildren: () =>
      import("app/content/roles/roles-routing.module").then(
        (m) => m.RoleRoutingModule
      ),
  },
  
];
