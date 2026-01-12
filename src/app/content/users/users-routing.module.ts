
import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { UserProfileComponent } from "../pages/content-pages/user-profile/user-profile.component";
import { AddUserComponent } from './components/add/add.component';
import { EditUserComponent } from './components/edit/edit.component';
import { ListUserComponent } from './components/list/list.component';
import { AddRoleComponent } from './components/add-role/add-role.component';


const routes: Routes = [
  // Module is lazy loaded, see app-routing.module.ts
  { path: "", redirectTo: "list", pathMatch: "full" },
  {
    path: "list",
    component: ListUserComponent,
    data: { title: "List of Users" },
  },
  {
    path: ":userId/list",
    component: ListUserComponent,
    data: { title: "List of Departments" },
  },
  {
    path: "add",
    component: AddUserComponent,
    data: { title: "Add User" },
  },
  {
    path: "addRole",
    component: AddRoleComponent,
    data: { title: "Add Role" },
  },
  {
    path: ":userId/edit/:id",
    component: EditUserComponent,
    data: { title: "Edit User" },
  },
  {
    path: "user-profile",
    component: UserProfileComponent,
    data: { title: "User Profile" },
  },

  // Fallback when no prior route is matched
  { path: "**", redirectTo: "", pathMatch: "full" },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UsersRoutingModule {
  static declarations = [
    AddUserComponent,
    EditUserComponent,
    ListUserComponent,
  ];
}
