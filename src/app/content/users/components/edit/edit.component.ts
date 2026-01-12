import { Component, OnInit, OnChanges } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { FormBuilder, Validators } from "@angular/forms";
import { finalize } from "rxjs/operators";
import { ActivatedRoute } from "@angular/router";
import { BreadcrumType } from "app/shared/breadcrum/breadcrum.component";
import { Router } from "@angular/router";

import { faWindowMaximize } from "@fortawesome/free-regular-svg-icons";
import { UserService } from '../../services/users.service';


@Component({
  selector: "app-edit-user",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditUserComponent
  extends BaseFormComponent
  implements OnInit {
  breadcrum: BreadcrumType[] = [
    {
      label: "Users",
      url: ["/users"],
    },
    {
      label: "Edit User",
    },
  ];

  user: any;
  userId: string;
  constructor(
    private formBuilder: FormBuilder,
    private _user: UserService,
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) {
    super();
  }

  ngOnInit() {
    this.userId = this.activatedRoute.snapshot.paramMap.get("userId");
    const id = this.activatedRoute.snapshot.paramMap.get("id");
    this.breadcrum.push({
      label: id,
    });
    id && this.getUserInfo(id);
  }

  getUserInfo(id: any) {
    this._user.getById(id).subscribe((res: any) => {
      this.user = res;
    });
  }

  updateUser(user: any) {
    console.log("userss", user);
    this.isLoading = true;
    this.isSubmitting = true;
    user.user_id = this.userId;
    this._user
      .updateUser(user)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          console.log(data);
          this._user.successMessage("User updated successfully!","Update");
          this.router.navigate(["/users", this.userId, "list"]);
        },
        (error: any) => {
          this.error = error;
        }
      );
  }
}
