import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { TranslateService } from '@ngx-translate/core';
import { FormNotesService } from 'app/content/service-forms/services/form-notes.service';
import { BaseFormComponent } from 'app/core';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-edit-note',
  templateUrl: './edit-note.component.html',
  styleUrls: ['./edit-note.component.scss']
})
export class EditNoteComponent extends BaseFormComponent implements OnInit {

  constructor(
    private _formNoteService: FormNotesService,
    private activeModal: NgbActiveModal,
    private _translate:TranslateService
  ) {
    super();
  }

  ngOnInit() {}

    updateNote(note: any) {
      this.isLoading = true;
      this.isSubmitting = true;
      note["formdata_id"] = this._formNoteService.appId;
      this._formNoteService
        .updateNote(note)
        .pipe(
          finalize(() => {
            this.isSubmitting = false;
            this.isLoading = false;
          })
        )
        .subscribe(
          (data: any) => {
            this._formNoteService.emitFormCrudChange("edit");
            this._formNoteService.successMessage("Form updated successfully!", "Updated");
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
