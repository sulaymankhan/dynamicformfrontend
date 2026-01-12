import { Component, OnInit, OnChanges } from "@angular/core";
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
  selector: "app-add-form",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddFormComponent extends BaseFormComponent implements OnInit {
  provinces: any[];
  constructor(
    private formBuilder: FormBuilder,
    private _serviceForms: ServiceFormsService,
    private activatedRoute: ActivatedRoute,
    private activeModal: NgbActiveModal,
    private router: Router,
    private _translate:TranslateService
  ) {
    super();
  }

  ngOnInit() {}

  addForm(form: any) {
    this.isLoading = true;
    this.isSubmitting = true;
    form["service_id"] = this._serviceForms.serviceId;
    form.organization_id=this._serviceForms.orgId;
    form.department_id=this._serviceForms.depId;
 

    this._serviceForms
      .addForm(form)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          this._serviceForms.emitFormCrudChange("add");
          this._serviceForms.successMessage("Form added successfully!");
          this.activeModal.dismiss();
        },
        (error: any) => {
          this.error = error.error.errors;
        }
      );
  }

  get getDirection(){
    return this._translate.currentLang == 'ps' || this._translate.currentLang == 'fa' ?
      'rtl':'ltr';
  }
}
