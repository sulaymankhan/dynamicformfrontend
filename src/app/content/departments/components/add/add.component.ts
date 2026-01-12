import { Component, OnInit } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { FormBuilder } from "@angular/forms";
import { finalize } from "rxjs/operators";
import { ActivatedRoute } from "@angular/router";
import { BreadcrumType } from "app/shared/breadcrum/breadcrum.component";
import { Router } from "@angular/router";
import { DepartmentService } from "../../services/departments.service";
import { UserService } from "app/content/users/services/users.service";

@Component({
  selector: "app-add-department",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddDepartmentComponent
  extends BaseFormComponent
  implements OnInit {
  orgId: string;
  breadcrum: BreadcrumType[] = [];
  provinces: any[];
  constructor(
    private _department: DepartmentService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    public _userService: UserService
  ) {
    super();
  }

  ngOnInit() {
    this.orgId = this.activatedRoute.snapshot.paramMap.get("orgId");
    this.manageBreadcrum(this.orgId);
  }

  manageBreadcrum(orgId) {
    let customUrl = "/departments/" + orgId+ "/list";
    this.breadcrum.push(
        {
          label: "Departments",
          url: customUrl,
        },
        {
          label: "Add Department",
      },
    );
  }

  addDepartment(dep: any) {
    this.isLoading = true;
    this.isSubmitting = true;
    dep.organization_id = this.orgId;
    this._department
      .addDepartment(dep)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          this._department.successMessage("Department added successfully!","Added!");
          this.router.navigate(["/departments", this.orgId, "list"]);
        },
        (error: any) => {
          this.error = error;
          this.isSubmitting = false;
        }
      );
  }
}
