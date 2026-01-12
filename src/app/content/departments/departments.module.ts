import { NgModule } from "@angular/core";
import { SharedModule } from "app/shared/shared.module";
import { NgxDatatableModule } from "@swimlane/ngx-datatable";
import { DropzoneModule } from "ngx-dropzone-wrapper";

import { TitleCasePipe } from "@angular/common";
import { DepartmentsRoutingModule } from "./departments-routing.module";
import { OrganizationFormComponent } from "./components/layouts/form/form.component";
@NgModule({
  declarations: [
    ...DepartmentsRoutingModule.declarations,
    OrganizationFormComponent,
  ],
  imports: [
    SharedModule,
    NgxDatatableModule,
    DropzoneModule,
    DepartmentsRoutingModule,
  ],
  providers: [TitleCasePipe],
})
export class DepartmentsModule {}
