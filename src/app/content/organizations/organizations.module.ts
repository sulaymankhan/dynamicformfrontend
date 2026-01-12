import { NgModule } from "@angular/core";
import { SharedModule } from "app/shared/shared.module";
import { NgxDatatableModule } from "@swimlane/ngx-datatable";
import { DropzoneModule } from "ngx-dropzone-wrapper";

import { TitleCasePipe } from "@angular/common";
import { OrganizationsRoutingModule } from "./organizations-routing.module";
import { OrganizationFormComponent } from "./components/layouts/form/form.component";
@NgModule({
  declarations: [
    ...OrganizationsRoutingModule.declarations,
    OrganizationFormComponent,
  ],
  imports: [
    SharedModule,
    NgxDatatableModule,
    DropzoneModule,
    OrganizationsRoutingModule,
  ],
  providers: [TitleCasePipe],
})
export class OrganazationsModule {}
