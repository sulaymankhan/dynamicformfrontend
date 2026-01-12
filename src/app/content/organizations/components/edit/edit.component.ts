import { Component, OnInit, OnChanges } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { FormBuilder, Validators } from "@angular/forms";
import { finalize } from "rxjs/operators";
import { ActivatedRoute } from "@angular/router";
import { BreadcrumType } from "app/shared/breadcrum/breadcrum.component";
import { Router } from "@angular/router";

import { faWindowMaximize } from "@fortawesome/free-regular-svg-icons";
import { OrganizationService } from "../../services/organization.service";

@Component({
  selector: "app-edit-organization",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditOrganizationComponent
  extends BaseFormComponent
  implements OnInit {
  breadcrum: BreadcrumType[] = [
    {
      label: "Organizations",
      url: ["/organizations"],
    },
    {
      label: "Edit Organization",
    },
  ];
  provinces: any[];
  organization: any;
  constructor(
    private formBuilder: FormBuilder,
    private _organization: OrganizationService,
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) {
    super();
  }

  ngOnInit() {
    const id = this.activatedRoute.snapshot.paramMap.get("id");
    this.breadcrum.push({
      label: id,
    });
    id && this.getOrganizationInfo(id);
  }

  getOrganizationInfo(id: any) {
    this._organization.getById(id).subscribe((res: any) => {
      this.organization = res;
    });
  }

  updateOrganization(org: any) {
    this.isLoading = true;
    this.isSubmitting = true;
    this._organization
      .updateOrganization(org)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          this._organization.successMessage(
            "Organization updated successfully!"
          );
          this.router.navigate(["/organizations"]);
        },
        (error: any) => {
          this.error = error;
        }
      );
  }
}
