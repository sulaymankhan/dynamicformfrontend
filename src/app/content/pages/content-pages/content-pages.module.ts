import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { TranslateModule } from "@ngx-translate/core";

import { ContentPagesRoutingModule } from "./content-pages-routing.module";

import { ComingSoonPageComponent } from "./coming-soon/coming-soon-page.component";
import { ErrorPageComponent } from "./error/error-page.component";
import { MaintenancePageComponent } from "./maintenance/maintenance-page.component";
import { UserProfileComponent } from './user-profile/user-profile.component';
import { HomePageComponent } from './home-page/home-page.component';

@NgModule({
  imports: [
    CommonModule,
    ContentPagesRoutingModule,
    FormsModule,
    NgbModule,
    TranslateModule,
  ],
  exports: [NgbModule, TranslateModule],
  declarations: [
    //ComingSoonPageComponent,
   // ErrorPageComponent,
    //MaintenancePageComponent,
    //UserProfileComponent,
    HomePageComponent,
  ],
})
export class ContentPagesModule {}
