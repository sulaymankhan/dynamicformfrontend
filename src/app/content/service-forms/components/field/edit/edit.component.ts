import { Component, OnInit, OnChanges, Input } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { FormBuilder, Validators } from "@angular/forms";
import { finalize } from "rxjs/operators";
import { ActivatedRoute } from "@angular/router";
import { BreadcrumType } from "app/shared/breadcrum/breadcrum.component";
import { Router } from "@angular/router";

import { faWindowMaximize } from "@fortawesome/free-regular-svg-icons";
import { ServiceFormsService } from "../../../services/serviceForms.service";
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";
import { TranslateService } from "@ngx-translate/core";

@Component({
  selector: "app-edit-field",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditFieldComponent extends BaseFormComponent implements OnInit {
  depId: string;
  @Input()
  form: any;
  @Input() formId:string;
  constructor(
    private _serviceForms: ServiceFormsService,
    private activeModal: NgbActiveModal,
    private _translate:TranslateService
  ) {
    super();
  }

  ngOnInit() {

  }

  updateField(form: any) {

    this.isLoading = true;
    this.isSubmitting = true;
    form.form_id = this._serviceForms.formId;
    this._serviceForms
      .updateField(form)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          this._serviceForms.emitFormCrudChange("editField");
          this._serviceForms.successMessage(
            "Field updated successfully!",
            "Updated!"
          );
        },
        (error: any) => {
          this.error = error;
        }
      );
  }


  get getDirection(){
    return this._translate.currentLang == 'ps' || this._translate.currentLang == 'fa' ?
      'rtl':'ltr';
  }
}
