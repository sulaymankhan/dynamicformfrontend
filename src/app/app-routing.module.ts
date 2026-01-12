import { NgModule } from "@angular/core";
import { RouterModule, Routes, PreloadAllModules } from "@angular/router";

import { FullLayoutComponent } from "./content/layouts/full/full-layout.component";
import { PublicLayoutComponent } from "./content/layouts/public/public-layout.component";
import { AuthShellComponent } from "./auth/components/auth-shell/auth-shell.component";
import { ErrorPageComponent } from "./content/pages/content-pages/error/error-page.component";
import { FULL_ROUTES } from "./shared/routes/full-layout.routes";
import { AUTH_ROUTES } from "./shared/routes/auth-layout.routes";

import { AuthenticationService } from "./core";
import { AuthenticationGuard } from "./core";
import { FormSubmittedComponent } from './content/service-forms/components/application/form-submitted/form-submitted.component';
import { LandingPageComponent } from "./content/public/public-forms/component/landing-page/landing-page.component";


const appRoutes: Routes = [
  {
    path: "",
    component: PublicLayoutComponent,
    loadChildren: () =>
      import("app/content/public/public-forms/public-forms.module").then(
        (m) => m.PublicFormsModule
      ),
    pathMatch: "full",
  },
  {
    path: "public",
    component: PublicLayoutComponent,
    loadChildren: () =>
      import("app/content/public/public-forms/public-forms.module").then(
        (m) => m.PublicFormsModule
      )
  },
  {
    path: "",
    component: FullLayoutComponent,
    data: { title: "Full Views" },
    children: FULL_ROUTES,
    canActivate: [AuthenticationGuard],
  },
  {
    path: "",
    component: AuthShellComponent,
    data: { title: "Auth Views" },
    children: AUTH_ROUTES,
  },
  // {
  //   path: "public",
  //   component: PublicFormsComponent,
  //   data: { title: "Public Services" },
  // },
  
  {
    path: "**",
    component: ErrorPageComponent,
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(appRoutes, {
      preloadingStrategy: PreloadAllModules,
      scrollPositionRestoration: "enabled",
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
