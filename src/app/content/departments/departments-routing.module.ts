import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { AddDepartmentComponent } from "./components/add/add.component";
import { EditDepartmentComponent } from "./components/edit/edit.component";
import { ListDepartmentComponent } from "./components/list/list.component";

const routes: Routes = [
  // Module is lazy loaded, see app-routing.module.ts
  { path: "", redirectTo: "list", pathMatch: "full" },
  {
    path: "list",
    component: ListDepartmentComponent,
    data: { title: "List of Department" },
  },
  {
    path: ":orgId/list",
    component: ListDepartmentComponent,
    data: { title: "List of Departments" },
  },
  {
    path: ":orgId/add",
    component: AddDepartmentComponent,
    data: { title: "Add Departmnet" },
  },
  {
    path: ":orgId/edit/:id",
    component: EditDepartmentComponent,
    data: { title: "Edit Department" },
  },

  // Fallback when no prior route is matched
  { path: "**", redirectTo: "", pathMatch: "full" },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DepartmentsRoutingModule {
  static declarations = [
    AddDepartmentComponent,
    EditDepartmentComponent,
    ListDepartmentComponent,
  ];
}
