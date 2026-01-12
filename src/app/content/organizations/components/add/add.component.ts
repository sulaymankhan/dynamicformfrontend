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
  selector: "app-add-organization",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddOrganizationComponent
  extends BaseFormComponent
  implements OnInit {
  breadcrum: BreadcrumType[] = [
    {
      label: "Organizations",
      url: ["/organizations"],
    },
    {
      label: "Add Organization",
    },
  ];
  provinces: any[];
  constructor(
    private formBuilder: FormBuilder,
    private _organization: OrganizationService,
    private router: Router
  ) {
    super();
  }

  ngOnInit() {}

  addOrganization(org: any) {
    this.isLoading = true;
    this.isSubmitting = true;
    this._organization
      .addOrganization(org)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          this._organization.successMessage("Organization added successfully!");
          this.router.navigate(["/organizations"]);
        },
        (error: any) => {
          this.error = error;
          this.isSubmitting = false;
        }
      );
  }
}
