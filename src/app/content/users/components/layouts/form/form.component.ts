import {
  Component,
  OnInit,
  OnChanges,
  Input,
  Output,
  EventEmitter,
} from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import {
  FormBuilder,
  Validators,
  AbstractControl,
  ValidatorFn,
} from "@angular/forms";
import { DropzoneConfigInterface } from "ngx-dropzone-wrapper";
import { environment } from "environments/environment";
import { UserService } from 'app/content/users/services/users.service';
import { TranslateService } from "@ngx-translate/core";


const defaultConfig: DropzoneConfigInterface = {
  clickable: true,
  addRemoveLinks: true,
};
@Component({
  selector: "app-user-form",
  templateUrl: "./form.component.html",
  styleUrls: ["./form.component.scss"],
})
export class UserFormComponent
  extends BaseFormComponent
  implements OnInit {
  @Input()
  public isSubmitting = false;

  @Input()
  public error = false;

  singleConfig: DropzoneConfigInterface = {
    ...defaultConfig,
    ...{
      maxFiles: 1,
    },
  };


  public roles: Array<any> = [];
  public organizations: Array<any> = [];
  public departments: Array<any> = [];
  roleType: string = "selectRole";
  @Input() user: any;
  newRole: string = "";
  listOfRoles = [];
  public flagRule = true;
  defaultCountry: any;
  selectedRoles:any[] =[];
  @Input() formMode: string;
  @Input() formValue: any;
  @Output() result: EventEmitter<any> = new EventEmitter<Object>();
  public passLen = '';
  public confLen = '';

  constructor(
    private formBuilder: FormBuilder,
    public _user: UserService,
    private _translate: TranslateService,

  ) {
    super();

  }

  ngOnInit() {
   // this.getAllRoles();
    this.getAllOrganizations();
    this.createForm();
    if (this.formMode === "edit") {
      this.formValue && this.populateForm();
    }

  
  }

  onUploadInit(args: any): void {
    // onUploadInit
    console.log("on upload init =>", args);
  }

  onUploadError(args: any): void {
    // onUploadError
    console.log("on error =>", args);
  }

  onUploadSuccess(args: any): void {
    // onUploadSuccess
    this.form.get("logo").setValue(args[1].path);
    this.form.markAsDirty();
  }
  private createForm() {
    this.form = this.formBuilder.group({
      id: "",
      name: ["", Validators.required],
      username: ["", Validators.required],
      email: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.required,Validators.minLength(6)]],
      confirmPassword: ["", [Validators.required,Validators.minLength(6)]],
      organization_id: [, Validators.required],
      department_id: [, Validators.required],
      roles: [, Validators.required],
    }
      , { validator: this.passwordConfirming });

  }

  private populateForm() {
    this.formValue.roles = this.formValue.roles.map(role => {
      return role.name
    })
    this.form.patchValue({
      id: this.formValue.id,
      name: this.formValue.name,
      username: this.formValue.username,
      email: this.formValue.email,
      organization_id: this.formValue.organization_id,
      department_id: this.formValue.department_id,
      roles: this.formValue.roles,
    });
    this.selectedRoles=this.formValue.roles;
    this.getDepartments(this.formValue.organization_id);
  }
  passwordConfirming(c: AbstractControl): { invalid: boolean } {
    if (c.get('password').value !== c.get('confirmPassword').value) {
      return { invalid: true };
    }
  }
  submit() {
    const a = {
      create: this.addUser,
      edit: this.putUser,
    };

    /**
     * Submit based on the @formMode
     */
    a[this.formMode].call(this);
  }

  addUser() {
    console.log("this user form data",this.form.value);
    
    this.result.emit(this.form.value);
  }
  putUser() {
    this.result.emit(this.form.value);
  }

  get getActionButtonText() {
    return this.formMode === "edit" ? "Update" : "Add";
  }
  get imageEndpointUrl() {
    return `${environment.serverUrl}/files/viewFile?path=`;
  }
  getAllRoles() {
    this.isLoading = true;
    this._user.getRoles().subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this._user.warningMessage("No roles found!", "Not found!");
        } else {
          this.roles = data
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }
  getAllOrganizations() {
    this.isLoading = true;
    this._user.getOrganizations().subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this._user.warningMessage("No organization found!", "Not found!");
        } else {
          this.organizations = data;
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  getDepartments(organization_id){
    this._user.getByOrganization(organization_id).subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length != 0) {
          this.departments = data;
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  organizationChange(value){
    console.log("the changed organization",value);
    this.isLoading = true;
    this._user.getByOrganization(value).subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this.departments = [];
          this._user.warningMessage("No department found!", "Not found!");
        } else {
          this.departments = data;
          this.selectedRoles=[];
          console.log("Departments data", this.departments);
          
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
    this._user.getRolesByOrganization(value).subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this.roles = [];
          this._user.warningMessage("No Role found!", "Not found!");
        } else {
          this.roles = data;
          
          console.log("Role data", this.roles);
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
    
  }


  changeRoleType(roleType) {
    this.flagRule = false;
    this.roleType = roleType;

  }
  addNewRole(newRole) {
    this.listOfRoles.push(newRole);
    for (let r of this.listOfRoles) {
      this.roles.push(r);
    }
    this.flagRule = true;
    this.roleType = 'selectRole';
    this.listOfRoles = [];

  }

  
}
