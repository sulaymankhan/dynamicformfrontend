import { Component, OnInit, OnChanges, Input } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { FormBuilder, Validators } from "@angular/forms";
import { finalize } from "rxjs/operators";
import { ActivatedRoute } from "@angular/router";
import { BreadcrumType } from "app/shared/breadcrum/breadcrum.component";
import { Router } from "@angular/router";

import { faWindowMaximize } from "@fortawesome/free-regular-svg-icons";
import { DepartmentServicesService } from "../../services/departmentServices.service";
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";
import { TranslateService } from "@ngx-translate/core";

@Component({
  selector: "app-edit-service",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditServiceComponent extends BaseFormComponent implements OnInit {
  depId: string;
  @Input()
  service: any;
  constructor(
    private formBuilder: FormBuilder,
    private _departmentService: DepartmentServicesService,
    private activatedRoute: ActivatedRoute,
    private activeModal: NgbActiveModal,
    private router: Router,
    private _translate:TranslateService,
  ) {
    super();
  }

  ngOnInit() {}

  updateService(ser: any) {
    this.isLoading = true;
    this.isSubmitting = true;
    ser.department_id = this._departmentService.departmentId;
    this._departmentService
      .updateService(ser)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          this._departmentService.emitServiceCrudChange("edit");
          this._departmentService.successMessage(
            "Service updated successfully!"
          );
          this.activeModal.dismiss();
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
