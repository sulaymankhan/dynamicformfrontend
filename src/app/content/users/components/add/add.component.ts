import  swal  from 'sweetalert2';
import { Component, OnInit } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { FormBuilder } from "@angular/forms";
import { finalize } from "rxjs/operators";
import { BreadcrumType } from "app/shared/breadcrum/breadcrum.component";
import { Router } from "@angular/router";
import { UserService } from '../../services/users.service';
import { TranslateService } from '@ngx-translate/core';



@Component({
  selector: "app-add-user",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddUserComponent
  extends BaseFormComponent
  implements OnInit {
  orgId: string;
  breadcrum: BreadcrumType[] = [
    {
      label: "Users",
      url: [`/users`],
    },
    {
      label: "Add User",
    },
  ];
  provinces: any[];
  errorArray: any[];
  constructor(
    private _translate: TranslateService,
    private _user: UserService,
    private router: Router
  ) {
    super();
  }

  ngOnInit() {

  }

  addUser(user: any) {
    this.isLoading = true;
    this.isSubmitting = true;
    this._user
      .addUser(user)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          this._user.successMessage("User added successfully!");
          this.router.navigate(["/users"]);
        },
        (error: any) => {
          this.error = error.error;
        }
      );
  }
}

