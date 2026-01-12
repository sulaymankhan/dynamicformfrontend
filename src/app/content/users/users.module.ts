import { NgModule } from "@angular/core";
import { SharedModule } from "app/shared/shared.module";
import { NgxDatatableModule } from "@swimlane/ngx-datatable";
import { DropzoneModule } from "ngx-dropzone-wrapper";

import { TitleCasePipe } from "@angular/common";
import { UsersRoutingModule } from "./users-routing.module";
import { UserFormComponent } from "./components/layouts/form/form.component";
import { AddRoleComponent } from './components/add-role/add-role.component';
import { PermessionsFormComponent } from './components/permessions-form/permessions-form.component';
import { AngularEditorModule } from "@kolkov/angular-editor";

@NgModule({
  declarations: [
    ...UsersRoutingModule.declarations,
    UserFormComponent,
    AddRoleComponent,
    PermessionsFormComponent,
  ],
  imports: [
    SharedModule,
    NgxDatatableModule,
    DropzoneModule,
    UsersRoutingModule,
    AngularEditorModule,

  ],
  providers: [TitleCasePipe],
})
export class UsersModule { }
