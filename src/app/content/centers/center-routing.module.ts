import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ListComponent } from './components/list/list.component';
import { CreateComponent } from './components/create/create.component';
import { EditComponent } from './components/edit/edit.component';

const routes: Routes = [
  // Module is lazy loaded, see app-routing.module.ts
  { path: "", redirectTo: "list", pathMatch: "full" },
  {
    path: "list",
    component: ListComponent,
    data: { title: "List of Centers" },
  },
  {
    path: ":orgId/list",
    component: ListComponent,
    data: { title: "List of Centers" },
  },
  {
    path: ":orgId/add",
    component: CreateComponent,
    data: { title: "Add Center" },
  },
  {
    path: ":orgId/edit/:id",
    component: EditComponent,
    data: { title: "Edit Center" },
  },
  // Fallback when no prior route is matched
  { path: "**", redirectTo: "", pathMatch: "full" },
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CenterRoutingModule { 
  static declarations = [
   ListComponent
  ];
}
