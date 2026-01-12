import { FormNotesService } from './../../../services/form-notes.service';
import { Component, OnInit, OnChanges } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { finalize } from "rxjs/operators";
import { faWindowMaximize } from "@fortawesome/free-regular-svg-icons";
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";
import { ServiceFormsService } from "app/content/service-forms/services/serviceForms.service";
import { TranslateService } from '@ngx-translate/core';


@Component({
  selector: 'app-add-note',
  templateUrl: './add-note.component.html',
  styleUrls: ['./add-note.component.scss']
})
export class AddNoteComponent extends BaseFormComponent implements OnInit {

  constructor(
    private _formNoteService: FormNotesService,
    private activeModal: NgbActiveModal,
    private _translate:TranslateService
  ) {
    super();
  }

  ngOnInit() {}

  addNote(form: any) {
    this.isLoading = true;
    this.isSubmitting = true;
    form["formdata_id"] = this._formNoteService.appId;
    this._formNoteService
      .addNote(form)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          this._formNoteService.emitFormCrudChange("add");
          this._formNoteService.successMessage("Form added successfully!","Added");
          this.activeModal.close();
        },
        (error: any) => {
          this.error = error;
        }
      );
  }
  get getDirection() {
    if (this._translate.currentLang == "ps" || this._translate.currentLang == "fa") {
      return  "rtl";
    }
    if (this._translate.currentLang == "en") {
        return "ltr";
    }
  }
}
