import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { AddOrganizationComponent } from "./components/add/add.component";
import { EditOrganizationComponent } from "./components/edit/edit.component";
import { ListOrganizationComponent } from "./components/list/list.component";
import { RouteGuard } from "app/guard/route.guard";

const routes: Routes = [
  
  // Module is lazy loaded, see app-routing.module.ts
  {
    path: "list",
    component: ListOrganizationComponent,
    data: {
      title: "List of Organizations",
      permission: ['organizations', '/organizations/show']
    },
    canActivate: [RouteGuard]
  },
  {
    path: "add",
    component: AddOrganizationComponent,
    data: {
      title: "Add Organization",
      permission: ['organizations', '/organizations/create']
    },
    canActivate: [RouteGuard]
  },
  {
    path: "edit/:id",
    component: EditOrganizationComponent,
    data: {
      title: "Edit Organization",
      permission: ['organizations', '/organizations/update']
    },
    canActivate: [RouteGuard]
  },
  {
    path: "",
    redirectTo: "list",
    pathMatch: "full"
  },

  // Fallback when no prior route is matched
  { path: "**", redirectTo: "", pathMatch: "full" },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OrganizationsRoutingModule {
  static declarations = [
    AddOrganizationComponent,
    EditOrganizationComponent,
    ListOrganizationComponent,
  ];
}
