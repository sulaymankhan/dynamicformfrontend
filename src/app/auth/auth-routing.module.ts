import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";

import { AuthShellComponent } from "./components/auth-shell/auth-shell.component";
import { AuthLoginComponent } from "./components/auth-login/auth-login.component";
import { AuthForgotPasswordComponent } from "./components/auth-forgot-password/auth-forgot-password.component";

const routes: Routes = [
  {
    path: "",
    component: AuthShellComponent,
    children: [
      { path: "", redirectTo: "/login", pathMatch: "full" },
      {
        path: "login",
        component: AuthLoginComponent,
        data: {
          title: "Login",
        },
      },
      {
        path: "forgot-password",
        component: AuthForgotPasswordComponent,
        data: {
          title: "Forgot password",
        },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuthRoutingModule {
  static declarations = [
    AuthForgotPasswordComponent,
    AuthLoginComponent,
    AuthShellComponent,
  ];
}
