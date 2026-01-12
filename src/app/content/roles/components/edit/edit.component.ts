import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators, FormArray } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { ApiService, BaseFormComponent } from 'app/core';
import { BreadcrumType } from 'app/shared/breadcrum/breadcrum.component';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UserService } from 'app/content/users/services/users.service';
import { PermessionsFormComponent } from 'app/content/users/components/permessions-form/permessions-form.component';
import { RolesService } from '../../services/roles.service';
import { HttpErrorResponse } from '@angular/common/http';


@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.scss']
})
export class EditComponent extends BaseFormComponent
  implements OnInit {


  breadcrum: BreadcrumType[] = [
    {
      label: "Edit Role",
      url: [`/roles`],
    },
    {
      label: "Edit Role",
    },
  ];


  permessions: any[];
  public role: any;
  roleId: any;
  actions: any[] = [];
  perFlag = false;
  isMasterSel = false;
  modelString: string = '';
  formMode: string = 'edit';
  roleForm: FormGroup;
  secName: string = '';
  selectedPermessions: any[] = [];
  activeButton = '';
  permissionCategories: any[] = [];
  modulePermissions: any[] = [];
  organizations: any = [];
  currentSelectedModule: any;
  //
  roleName:string;
  roleOrganization:any;

  constructor(
    private fb: FormBuilder,
    public _user: UserService,
    private _role: RolesService,
    public _translate: TranslateService,
    private router: Router,
    private _modal: NgbModal,
    private activatedRoute: ActivatedRoute,
  ) {
    super();

  }


  ngOnInit(): void {
    this.roleId = this.activatedRoute.snapshot.paramMap.get("id");
    this.getRole(this.roleId);
    this.createForm();
    this.getPermessions();
    this.getAllOrganizations();
  }

  getRole(role_id: any) {
    this.isLoading = true;
    this._role.getRole(role_id).subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this._role.warningMessage("No Role found!", "Not found!");
        } else {

          console.log('role data', data);
          this.role = data[0];

          //role defined permissions
          let rolePermissions = data[0].permissions;
          rolePermissions.forEach((permission: any, key: any) => {
            if (!this.selectedPermessions.includes(permission.name)) {
              this.selectedPermessions.push(permission.name);
            }
          });
          this.roleName=this.role.name;
          this.roleOrganization=this.role.org_id;
          //console.log('selected permissions', this.selectedPermessions);
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  getselectedCategoryPermissions(category) {
    this.activeButton = category;
    this.getPermissionByModulName(category);
  }

  getPermissionByModulName(moduleName) {
    this.permessions.forEach((module: any, key: any) => {
      if (module.module_name == moduleName) {
        this.modulePermissions = module.permissions;
        this.currentSelectedModule = moduleName;
      }
    });
  }

  onPermissionChange(p, checked) {
    
    
    //add specific selected permision if it's not selected yet
    if (checked && !this.selectedPermessions.includes(p.name) && p.name !== this.currentSelectedModule) {
      this.selectedPermessions.push(p.name);
      console.log('permisions', this.selectedPermessions);
    }

    //add all permissions
     if (checked && p.name == this.currentSelectedModule) {
      this.getPermissionByModulName(this.currentSelectedModule);
      this.modulePermissions.forEach((permissions, index) => {
        if (!this.selectedPermessions.includes(permissions.name)) {
          this.selectedPermessions.push(permissions.name);
        }
      }); 
      console.log('permissions', this.selectedPermessions);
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
      console.log('permissions', this.selectedPermessions);
    }
  }

  createForm() {
    this.roleForm = this.fb.group({
      id: [ this.roleId, Validators.required],
      name: ["", Validators.required],
      org_id: ["", Validators.required],
      permission: ["", Validators.required],
    });
  }

  getPermessions() {
    this.isLoading = true;
    this._user.getAllPermessions().subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this._user.warningMessage("No user found!", "Not found!");
        } else {
          this.permessions = data;
        }
        this.getselectedCategoryPermissions(this.permessions[0].module_name);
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
    role['name'] = this.roleName;
 
    this.isLoading = true;
    this.isSubmitting = true;
    this._role
      .updateRole(role)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          this.router.navigate(['/roles','list']);
          this._user.successMessage("Role Updated successfully!",'Update');
        },
        (error: HttpErrorResponse) => {
          if (error.status == 403) {
            this._user.warningMessage("Access Denied!", this._translate.instant("unauthorized"));
          }
        }
      );
  }

  isDisabledSubmit() {
    if (this.selectedPermessions.length === 0 && this.roleName != "admin" && this.roleName != "super_admin") {
      return true;
    } return false;
  }

}
