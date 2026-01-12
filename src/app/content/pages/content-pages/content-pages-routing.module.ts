import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";

import { ComingSoonPageComponent } from "./coming-soon/coming-soon-page.component";
import { ErrorPageComponent } from "./error/error-page.component";
import { HomePageComponent } from "./home-page/home-page.component";
import { MaintenancePageComponent } from "./maintenance/maintenance-page.component";

const routes: Routes = [
  {
    path: "",
    children: [
      {
        path: "comingsoon",
        component: ComingSoonPageComponent,
        data: {
          title: "Coming Soon page",
        },
      },
      {
        path: "error",
        component: ErrorPageComponent,
        data: {
          title: "Error Page",
        },
      },

      {
        path: "maintenance",
        component: MaintenancePageComponent,
        data: {
          title: "Maintenance Page",
        },
      },
      {
        path: "home",
        component: HomePageComponent,
        data: {
          title: "Home Page",
        },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ContentPagesRoutingModule {}
