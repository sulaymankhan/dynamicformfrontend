import { NgModule } from '@angular/core';
import { RouterModule, Routes, PreloadAllModules } from '@angular/router';
import { ListComponent } from './components/list/list.component';
import { EditComponent } from './components/edit/edit.component';
// import { AddRoleComponent } from './components/add/add-role.component';

const appRoutes: Routes = [
  // Module is lazy loaded, see app-routing.module.ts
  {
    path: "",
    redirectTo: "list",
    pathMatch: "full"
  },
  {
    path: "list",
    component: ListComponent,
    data: { title: "List of roles" },
  }
  ,
  {
    path: "edit/:id",
    component: EditComponent,
    data: { title: "Edit Role" },
  },
];


@NgModule({

  imports: [
    RouterModule.forChild(appRoutes)
  ],
  exports: [RouterModule
  ],

})
export class RoleRoutingModule {

  static declarations = [
    ListComponent,
    EditComponent,
  ];
}
