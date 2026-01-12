import { Component, OnInit, OnChanges } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { FormBuilder, Validators } from "@angular/forms";
import { finalize } from "rxjs/operators";
import { ActivatedRoute } from "@angular/router";
import { BreadcrumType } from "app/shared/breadcrum/breadcrum.component";
import { Router } from "@angular/router";

import { faWindowMaximize } from "@fortawesome/free-regular-svg-icons";
import { DepartmentServicesService } from "../../services/departmentServices.service";
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";
import { TranslateService } from '@ngx-translate/core';
import { ServiceFormsService } from "app/content/service-forms/services/serviceForms.service";
import { UserService } from "app/content/users/services/users.service";

@Component({
  selector: "app-add-service",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddServiceComponent extends BaseFormComponent implements OnInit {
  depId: string;
  provinces: any[];

  constructor(
    private formBuilder: FormBuilder,
    private _departmentService: DepartmentServicesService,
    private activatedRoute: ActivatedRoute,
    private activeModal: NgbActiveModal,
    private router: Router,
    private _translate:TranslateService,
    private _serviceForms: ServiceFormsService,
    private _userServices:UserService,
  ) {
    super();
  }

  ngOnInit() {}

  addService(ser: any) {
    this.isLoading = true;
    this.isSubmitting = true;
    ser.department_id = this._departmentService.departmentId;
    ser.organization_id = this._userServices.getAdminOrg;
    if(this._userServices.hasRole('super_admin')){
      ser.organization_id = this._serviceForms.orgId;
    }
    console.log("services details" ,ser);
    this._departmentService
      .addService(ser)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          this._departmentService.emitServiceCrudChange("add");
          this._departmentService.successMessage("Service added successfully!");
          this.activeModal.dismiss();
        },
        (error: any) => {
          this.error = error;
          this.isSubmitting = false;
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
