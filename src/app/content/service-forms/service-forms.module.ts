import { NgModule } from "@angular/core";
import { SharedModule } from "app/shared/shared.module";
import { NgxDatatableModule } from "@swimlane/ngx-datatable";
import { DropzoneModule } from "ngx-dropzone-wrapper";
import { ArchwizardModule } from "angular-archwizard";
import { DragDropModule } from "@angular/cdk/drag-drop";

import { TitleCasePipe } from "@angular/common";
import { ServiceFormsRoutingModule } from "./service-forms-routing.module";
import { FormFormComponent } from "./components/layouts/form/form.component";
import { FieldFormComponent } from "./components/layouts/field-form/field-form.component";
import { AddFormComponent } from "./components/add/add.component";
import { EditFormComponent } from "./components/edit/edit.component";
import { AddFieldComponent } from "./components/field/add/add.component";
import { EditFieldComponent } from "./components/field/edit/edit.component";
import { ApplicationFormComponent } from "./components/layouts/application-form/application-form.component";
import { SubmittedApplicationComponent } from "./components/submitted-application/submitted-application.component";
import { NoteFormComponent } from "./components/submitted-application/note-form/note-form.component";
import { AddNoteComponent } from "./components/submitted-application/add-note/add-note.component";
import { EditNoteComponent } from "./components/submitted-application/edit-note/edit-note.component";

import { ImageViewerModule } from "ngx-image-viewer";

import { TabsModule } from "ngx-bootstrap/tabs";

import { ProcessFormComponent } from "./components/processes/components/layouts/form/form.component";
import { EditProcessComponent } from "./components/processes/components/edit/edit.component";
import { AddProcessComponent } from "./components/processes/components/add/add.component";
import { AngularEditorModule } from "@kolkov/angular-editor";
import { ApplicationEventComponent } from "./components/application/application-event/application-event.component";
import { NgxSpinnerModule } from "ngx-spinner";
import { CenterAppointmentComponent } from './components/layouts/center-appointment/center-appointment.component';
import { FileUploadModalComponent } from './components/field/file-upload-modal/file-upload-modal.component';

@NgModule({
  declarations: [
    ...ServiceFormsRoutingModule.declarations,
    FieldFormComponent,
    FormFormComponent,
    SubmittedApplicationComponent,
    NoteFormComponent,
    AddNoteComponent,
    EditNoteComponent,
    ProcessFormComponent,
    ApplicationEventComponent,
    FileUploadModalComponent,
    
  
  ],
  imports: [
    SharedModule,
    NgxDatatableModule,
    DropzoneModule,
    ServiceFormsRoutingModule,
    ArchwizardModule,
    DragDropModule,
    AngularEditorModule,
    ImageViewerModule.forRoot(),
    TabsModule.forRoot(),
    NgxSpinnerModule,
  ],
  entryComponents: [
    AddFieldComponent,
    AddProcessComponent,
    EditFieldComponent,
    AddFormComponent,
    EditFormComponent,
    EditProcessComponent,
  ],
  providers: [TitleCasePipe],
})
export class ServiceFormsModule {}
