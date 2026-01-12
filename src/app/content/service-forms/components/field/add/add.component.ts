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
  selector: "app-add-field",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddFieldComponent extends BaseFormComponent implements OnInit {
  provinces: any[];
  breadcrum: BreadcrumType[] = [];
  @Input() formId:string;
  @Input() public serId:string;

  constructor(
    private formBuilder: FormBuilder,
    private _serviceForms: ServiceFormsService,
    private activatedRoute: ActivatedRoute,
    private activeModal: NgbActiveModal,
    private router: Router,
    private _translate:TranslateService,
  ) {
    super();
  }

  ngOnInit() {
    // let serId = this._serviceForms.serviceId;
    // this.manageBreadcrum(serId);
    // alert("sID"+this._serviceForms.serviceId);
  }

  // manageBreadcrum(serId) {
  //   let customUrl = "/forms/"+serId+"/list";
  //   console.log(customUrl)
  //   this.breadcrum.push(
  //       {
  //         label: "Forms",
  //         url: customUrl,
  //       },
  //       {
  //         label: "Submit form",
  //     }
  //   );
  // }

  addField(form: any) {
    console.log(form)
    this.isLoading = true;
    this.isSubmitting = true;
    form.form_id = this._serviceForms.formId;
    this._serviceForms
      .addField(form)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          this._serviceForms.emitFormCrudChange("addField");
          this._serviceForms.successMessage(
            "Field added successfully!",
            "Added!"
          );
          this._serviceForms.setFieldId(data.id);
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
