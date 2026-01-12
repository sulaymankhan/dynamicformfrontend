import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators, FormArray } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { ApiService, BaseFormComponent } from 'app/core';
import { BreadcrumType } from 'app/shared/breadcrum/breadcrum.component';
import { UserService } from '../../services/users.service';
import { Router } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PermessionsFormComponent } from '../permessions-form/permessions-form.component';
import { HttpErrorResponse } from '@angular/common/http';


@Component({
  selector: 'app-add-role',
  templateUrl: './add-role.component.html',
  styleUrls: ['./add-role.component.scss']
})
export class AddRoleComponent extends BaseFormComponent implements OnInit {

  breadcrum: BreadcrumType[] = [
    {
      label: "Users",
      url: [`/users`],
    },
    {
      label: "Add Role",
    },
  ];


  permissions: any[];
  actions: any[] = [];
  sections: any[] = [];
  public perList: any[];
  perFlag = false;
  isMasterSel = false;
  modelString: string = '';
  formMode: string = 'create';
  roleForm: FormGroup;
  secName: string = '';
  selectedPermessions: any[] = [];
  activeButton = '';
  permissionCategories: any[] = [];
  modulePermissions: any[] = [];
  organizations: any = [];
  currentSelectedModule: any;
  roleName:string;

  constructor(
    private fb: FormBuilder,
    public _user: UserService,
    public _translate: TranslateService,
    private router: Router,
    private _modal: NgbModal,
  ) {
    super();

  }


  ngOnInit(): void {
    this.perList = this._user.permissions;
    this.createForm();
    this.getPermessions();
    this.getAllOrganizations();
  }

  getselectedCategoryPermissions(category) {
    this.activeButton = category;
    this.getPermissionByModulName(category);
  }

  getPermissionByModulName(moduleName) {
    this.permissions.forEach((module: any, key: any) => {
      if (module.module_name == moduleName) {
        this.modulePermissions = module.permissions;
        this.currentSelectedModule = moduleName;
        console.log("modul permissons" ,this.modulePermissions);
      }
    });
  }

  onPermissionChange(p, checked) {
    //add specific selectd permision if it's not selected yet
    if (checked && !this.selectedPermessions.includes(p.name) && p.name !== this.currentSelectedModule) {
      this.selectedPermessions.push(p.name);
      console.log('permisions', this.selectedPermessions);
    }

    //add all permisions
     if (checked && p.name == this.currentSelectedModule) {
      this.getPermissionByModulName(this.currentSelectedModule);
      this.modulePermissions.forEach((permissions, index) => {
        if (!this.selectedPermessions.includes(permissions.name)) {
          this.selectedPermessions.push(permissions.name);
        }
      }); 
      console.log('permisions', this.selectedPermessions);
    }

    //unchek all 
    if (checked || !checked && !p.name == this.currentSelectedModule) {
      this.selectedPermessions.forEach((permissions, index) => {
        if (this.selectedPermessions.includes(permissions.includes(this.currentSelectedModule))) {
          this.selectedPermessions.splice(index, 1);
        }
      });
    }
    //uncheck one
    if (!checked && this.selectedPermessions.includes(p.name)) {
      this.selectedPermessions.forEach((permissions, index) => {
        if (this.selectedPermessions.includes(p.name) && p.name == permissions) {
          this.selectedPermessions.splice(index, 1);
        }
      });
      const index: number = this.selectedPermessions.indexOf(this.currentSelectedModule);
      if (index !== -1) {
          this.selectedPermessions.splice(index, 1);
      } 
      console.log('permisions', this.selectedPermessions);
    }
  }

  createForm() {
    this.roleForm = this.fb.group({
      name: ["", Validators.required],
      org_id: ["", Validators.required],
      permission: ["", Validators.required],
    });
  }

  getPermessions() {
    this.isLoading = true;
    this._user.getAllPermessions().subscribe(
      (data: any) => {
        console.log("DATA",data);
        this.isLoading = false;
        if (data.length == 0) {
          this._user.warningMessage("No user found!", "Not found!");
        } else {
          this.permissions = data;
        }
        console.log("permisiosnsdf " ,this.permissions);
        this.getselectedCategoryPermissions(this.permissions[0].module_name);
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  get getActionButtonText() {
    return this.formMode === "edit" ? "Update" : "Add";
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

  submit() {
    let role = this.roleForm.value;
    role['permission'] = this.selectedPermessions;
    this.isLoading = true;
    this.isSubmitting = true;
    this._user
      .addRole(role)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          this._user.successMessage("Role added successfully!");
          this.router.navigate(["/roles/list"]);
        },
        (error: HttpErrorResponse) => {
          if (error.status == 403) {
            this._user.warningMessage("Access Denied!", this._translate.instant("unauthorized"));
          }
        }
      );

    console.log("data", role);
  }


  isDisabledSubmit() {
    if (this.selectedPermessions.length === 0 && this.roleName != "admin" && this.roleName != "super_admin") {
      return true;
    } return false;
  }
}
