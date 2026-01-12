import { Component, OnInit, OnChanges } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { FormBuilder, Validators } from "@angular/forms";
import { finalize } from "rxjs/operators";
import { ActivatedRoute } from "@angular/router";
import { BreadcrumType } from "app/shared/breadcrum/breadcrum.component";
import { Router } from "@angular/router";

import { faWindowMaximize } from "@fortawesome/free-regular-svg-icons";
import { DepartmentService } from "../../services/departments.service";

@Component({
  selector: "app-edit-department",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditDepartmentComponent
  extends BaseFormComponent
  implements OnInit {
  breadcrum: BreadcrumType[] = [];
 
  
  provinces: any[];
  department: any;
  orgId: string;
  constructor(
    private formBuilder: FormBuilder,
    private _department: DepartmentService,
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) {
    super();
  }

  ngOnInit() {
    this.orgId = this.activatedRoute.snapshot.paramMap.get("orgId");
    const id = this.activatedRoute.snapshot.paramMap.get("id");
    this.manageBreadcrum(id,this.orgId);
    id && this.getDepartmentInfo(id);
  }
  manageBreadcrum(depId, orgId) {
    let customUrl = "/departments/" + orgId+ "/list";
    console.log(customUrl)
    this.breadcrum.push(
        {
          label: "Departments",
          url: customUrl,
        },
        {
          label: "Edit Department",
      },
      {
          label: depId,
        }
    );
  }

  getDepartmentInfo(id: any) {
    this._department.getById(id).subscribe((res: any) => {
      this.department = res;
    });
  }

  updateDepartment(dep: any) {
    this.isLoading = true;
    this.isSubmitting = true;
    dep.organization_id = this.orgId;
    this._department
      .updateDepartment(dep)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          this._department.successMessage("Department updated successfully!","Update");
          this.router.navigate(["/departments", this.orgId, "list"]);
        },
        (error: any) => {
          this.error = error;
        }
      );
  }
}
