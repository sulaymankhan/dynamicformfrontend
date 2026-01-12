import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { AddServiceComponent } from "./components/add/add.component";
import { EditServiceComponent } from "./components/edit/edit.component";
import { ListServicesComponent } from "./components/list/list.component";

const routes: Routes = [
  // Module is lazy loaded, see app-routing.module.ts
  { path: "", redirectTo: "list", pathMatch: "full" },
  {
    path: "list",
    component: ListServicesComponent,
    data: { title: "List of Services" },
  },
  {
    path: ":depId/list",
    component: ListServicesComponent,
    data: { title: "List of Services" },
  },

  // Fallback when no prior route is matched
  { path: "**", redirectTo: "", pathMatch: "full" },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DepartmentServicesRoutingModule {
  static declarations = [
    ListServicesComponent,
    AddServiceComponent,
    EditServiceComponent,
  ];
}
