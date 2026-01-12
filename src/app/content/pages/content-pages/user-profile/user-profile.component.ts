
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { UserService } from 'app/content/users/services/users.service';
import { BaseFormComponent, CredentialsService } from 'app/core';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.scss']
})
export class UserProfileComponent  extends BaseFormComponent
implements OnInit {

  public credentials: any;
  public editFlag: boolean = false;
  public result: any;
  public pass: any;
  public ver: string = '';
  public passChange: boolean = true;
  public userProfile: any;
;
constructor(
  private _credential: CredentialsService,
  private formBuilder: FormBuilder,
  private _translate: TranslateService,
  private _user: UserService,
  private router: Router,

) {
  super();
}

  ngOnInit(): void {
     this.credentials = this.getCredentials();
    this.getUserData(this.credentials.id);
    this.createForm();
    console.log("Credentials",this.credentials);
  }


  /**
   * 
   * @getUserData : this method is fetching the data of logged user
   */
  getUserData(id: any) {
      this.isLoading = true;
      this._user.getById(id).subscribe(
        (data: any) => {
          this.isLoading = false;
          if (data.length == 0) {
            this._user.warningMessage("No user found!", "Not found!");
          } else {
            this.userProfile = data;
        
            this.allowEditing('false');

          }
        },
        (err: any) => {
          console.log(err);
        }
      );
  }
 
   /**
   * 
   * @getCredential : this method is fetching the credential from local storage
   */
  getCredentials() {
    return this._credential.credentials;
  }

   /**
   * 
   * @createForm : this method is creating a reactive form
   */
  private createForm() {
    this.form = this.formBuilder.group({
      id: "",
      name: ["", Validators.required],
      email: ["", [Validators.required, Validators.email]],
      username: ["", Validators.required],
      password: ["",[Validators.minLength(6), Validators.required]],
      verify: ["", Validators.required],
      department_id: "",
      organization_id: "",
      contact_no: "",
      roles: "",
      access_token:"",

    });
  }

  /**
   * 
   * @populateForm: this method fills the form with user data
   * 
   */

  populateForm() {
    this.form.setValue({
      id: this.userProfile.id,
      name: this.userProfile.name,
      email: this.userProfile.email,
      username: this.userProfile.username,
      access_token:this.credentials.access_token,
      password: "*******",
      verify: "*******",
      department_id: this.userProfile.department_id,
      organization_id: this.userProfile.organization_id,
      contact_no: this.userProfile.contact_no,
      roles: this.userProfile.roles.map((r) => {
        return r.name;
      })
    });
  }


  /**
   * 
   * @allowEditing: change editing permession of the form
   */

  allowEditing(flag) {
    this.populateForm();
    if (flag == 'false') {
      this.editFlag = false;
      this.form.disable();
    }
    else {
      this.editFlag = true;
      this.form.enable();
      this.form.get('password').setValue('');
      this.form.get('verify').setValue('');
    }
    
  }


  /**
   * 
   * submit form data
   */
  submit() {
    this.result = this.form.value;
    this.updateProfile(this.result);
  }

/**
 * 
 * @updateProfile: update user profile
 */
  updateProfile(user: any) {
    this.isLoading = true;
    this.isSubmitting = true;
    this._user
      .updateProfile(user)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          this._user.successMessage("Profile successfully updated", "Updated");
          this.router.navigate(['/users']);
        },
        (error: any) => {
          this.error = error.error.errors.organization_id;
          this.isSubmitting = true;
        }
      );
  }

}
