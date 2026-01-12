import { Component, OnInit, OnChanges, Input } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { FormBuilder, Validators } from "@angular/forms";
import { finalize } from "rxjs/operators";
import { ActivatedRoute } from "@angular/router";
import { BreadcrumType } from "app/shared/breadcrum/breadcrum.component";
import { Router } from "@angular/router";

import { faWindowMaximize } from "@fortawesome/free-regular-svg-icons";
import { ServiceFormsService } from "../../services/serviceForms.service";
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";
import { TranslateService } from "@ngx-translate/core";

@Component({
  selector: "app-edit-form",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditFormComponent extends BaseFormComponent implements OnInit {
  depId: string;
  @Input()
  form: any;
  constructor(
    private _serviceForms: ServiceFormsService,
    private activeModal: NgbActiveModal,
    private _translate:TranslateService
  ) {
    super();
  }

  ngOnInit() {
  }

  updateForm(ser: any) {
    this.isLoading = true;
    this.isSubmitting = true;
     let serId = this._serviceForms.serviceId;
    if(serId){
      ser.service_id = serId;
    }else{
      ser.service_id = this.form.service_id;
    }

    this._serviceForms
      .updateForm(ser)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          this._serviceForms.emitFormCrudChange("edit");
          this._serviceForms.successMessage(
            "Form updated successfully!",
            "Updated!"
          );
          this.activeModal.dismiss();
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
