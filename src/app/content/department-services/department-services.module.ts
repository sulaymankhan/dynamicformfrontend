import { NgModule } from "@angular/core";
import { SharedModule } from "app/shared/shared.module";
import { NgxDatatableModule } from "@swimlane/ngx-datatable";
import { DropzoneModule } from "ngx-dropzone-wrapper";

import { TitleCasePipe } from "@angular/common";
import { DepartmentServicesRoutingModule } from "./department-services-routing.module";
import { ServiceFormComponent } from "./components/layouts/form/form.component";
import { AddServiceComponent } from "./components/add/add.component";
import { EditServiceComponent } from "./components/edit/edit.component";
@NgModule({
  declarations: [
    ...DepartmentServicesRoutingModule.declarations,
    ServiceFormComponent,
  ],
  imports: [
    SharedModule,
    NgxDatatableModule,
    DropzoneModule,
    DepartmentServicesRoutingModule,
  ],
  entryComponents: [AddServiceComponent, EditServiceComponent],
  providers: [TitleCasePipe],
})
export class DepartmentServicesModule {}
