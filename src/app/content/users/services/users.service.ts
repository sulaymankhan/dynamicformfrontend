import { Injectable } from "@angular/core";
import { ApiService, CredentialsService } from "app/core";
import { Observable } from "rxjs";
import { ToastrService } from "ngx-toastr";
import { TranslateService } from "@ngx-translate/core";
import { environment } from "environments/environment";

const routes = {
  all: () => `/super-admin/users`,
  allPermissions: () => `/admin/permissions`,
  permissions: (id: string) => `/users/${id}/getPemissions`,
  findByOrganization: (id: string) =>
    `/super-admin/users?organization_id=${id}`,
  findOne: (id: string) => `/super-admin/users/${id}`,
  create: () => "/super-admin/users",
  createRule: () => "/super-admin/roles",
  createPer: () => "/admin/permissions",
  update: (id: string) => `/super-admin/users/${id}`,
  delete: (id: string) => `/super-admin/users/${id}`,
  roles: () => `/super-admin/roles`,
  rolesByOrg: (id: string) => `/super-admin/roles?org=${id}`,
  organizations: () => `/super-admin/organizations`,
  searchByQuery: (q) => `/super-admin/users?searchQuery=${q}`,
  updateProfile: (id) => `/super-admin/users/${id}`,
  findDepByOrganization: (id: string) => `/admin/departments?organization_id=${id}`,

};

@Injectable({
  providedIn: "root",
})
export class UserService {
  positionClass: string;
  userOrgId: number;
  userCurrentPermissions:any[]=[];
  _adminOrgId: string;
  _isPublic:boolean=false;
  constructor(
    private _api: ApiService,
    private _toastr: ToastrService,
    private _translate: TranslateService,
    private _credential: CredentialsService,
  ) {
    this.positionClass =
      this._translate.currentLang == "en"
        ? "toast-top-right"
        : "toast-top-left";
  }


  getAll(): Observable<any[]> {
    return this._api.get<any>(routes.all());
  }

  getAllPermessions(): Observable<any[]> {
    return this._api.get<any>(routes.allPermissions());
  }
  getUserPermissions(userId: string): Observable<any[]> {
    return this._api.get<any>(routes.permissions(userId));
  }

  getById(id: string): Observable<any[]> {
    return this._api.get<any>(routes.findOne(id));
  }
  // getByOrganization(id: string): Observable<any[]> {
  //   return this._api.get<any>(routes.findByOrganization(id));
  // }
  addUser(user: any): Observable<any> {
    return this._api.postWithToken<any>(routes.create(), user);
  }

  addRole(role: any): Observable<any> {
    return this._api.postWithToken<any>(routes.createRule(), role);
  }

  addPermession(per: any): Observable<any> {
    return this._api.postWithToken<any>(routes.createPer(), per);
  }
  // addRole(role:any): Observable<any>{
  //   return this._api.postWithToken<any>(routes.addRole(), role);
  // }
  updateUser(user: any): Observable<any> {
    return this._api.putWithToken<any>(routes.update(user.id), user);
  }
  deleteUser(id: string): Observable<any> {
    return this._api.deleteById<any>(routes.delete(id));
  }
  getRoles(): Observable<any[]> {
    return this._api.get<any>(routes.roles());
  }
  getRolesByOrganization(id): Observable<any[]> {
    return this._api.get<any>(routes.rolesByOrg(id));
  }
  getOrganizations(): Observable<any[]> {
    return this._api.get<any>(routes.organizations());
  }

  searchByQuery(q) {
    return this._api.get(routes.searchByQuery(q));
  }


  updateProfile(user) {
    return this._api.putWithToken<any>(routes.updateProfile(user.id), user);
  }

  getByOrganization(id: string): Observable<any[]> {
    return this._api.get<any>(routes.findDepByOrganization(id));
  }

  successMessage(message: string, type: string = "Added!") {
    this._toastr.success(
      this._translate.instant(message),
      this._translate.instant(type),
      {
        closeButton: true,
        positionClass: this.positionClass,
      }
    );
  }
  warningMessage(message: string, type: string = "Added!") {
    let positionClass =
      this._translate.currentLang == "en"
        ? "toast-top-right"
        : "toast-top-left";
    this._toastr.warning(
      this._translate.instant(message),
      this._translate.instant(type),
      {
        closeButton: true,
        positionClass: this.positionClass,
      }
    );
  }
  public get imageEndpointUrl() {
    return `${environment.serverUrl}/files/viewFile?path=`;
  }
  goHome() { }


  get permissions() {
    let permissions = [
      {
        "moduleEnglishName": "Departments",
        "moduleDariName": "دیپارتمنت ها",
        "modulePashtoName": "ډیپارټمنټونه",
        "modulePath": "app/departments",
        "actions": [
          {
            "actionEnglishName": "Create", "actionDariName": "ایجاد", "actionPashtoName": "جوړول",
            "actionEnglishDescription": "This allows User to create a department withen an Organization",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا یک دیپارتمنت را در یک ارگان ایجاد نماید",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی تر څو په یوه ارګان کې یو ډیپارټمنټ جوړ کړی",
            "permissionName": "/departments/create"
          },

          {
            "actionEnglishName": "Update", "actionDariName": "بروز سازی", "actionPashtoName": "اوسمهالول",
            "actionEnglishDescription": "This allows User to update a department withen an Organization",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا یک دپارتمنت را در یک ارگان بروز سازد",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی تر څو په یوه ارګان کې یو ډیپارټمنټ اوسمهاله کړی",
            "permissionName": "/departments/update"
          },

          {
            "actionEnglishName": "delete", "actionDariName": "حذف", "actionPashtoName": "ړنګول",
            "actionEnglishDescription": "This allows User to delete a department from an Organization",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا یک دپارتمنت را در یک ارگان حذف نماید",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی تر څو په یوه ارګان کې یو ډیپارټمنټ ړنګ کړی",
            "permissionName": "/departments/delete"
          },

          {
            "actionEnglishName": "listing", "actionDariName": "لست نمودن", "actionPashtoName": "لړلیک",
            "actionEnglishDescription": "This allows User to show list of departments withen an Organization",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا  دپارتمنت هارا در یک ارگان به شکل یک لست نشان دهد",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی تر څو په یوه ارګان کې ډیپارټمنټونه لیست کی وښایي ",
            "permissionName": "/departments/index"
          },

          {
            "actionEnglishName": "show", "actionDariName": "نشان دادن", "actionPashtoName": "ښودل",
            "actionEnglishDescription": "This allows User to show details of a department withen an Organization",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا جزئیات یک دپارتمنت را در یک ارگان نشان دهد",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی تر څو په یوه ارګان کې یو ډیپارټمنټ وښایي ",
            "permissionName": "/departments/show"
          }
        ]
      },

      {
        "moduleEnglishName": "Services",
        "moduleDariName": "خدمات",
        "modulePashtoName": "خدمات",
        "modulePath": "app/services",
        "actions": [
          {
            "actionEnglishName": "Create", "actionDariName": "ایجاد", "actionPashtoName": "جوړول",
            "actionEnglishDescription": "This allows User to create a service section withen a department",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا یک بخش خدمات را در یک دیپارتمنت ایجاد نماید",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی تر څو په یوه ډیپارټمنټ کی د خدماتو یو څانګه جوړه کړی",
            "permissionName": "/services/create"
          },

          {
            "actionEnglishName": "Update", "actionDariName": "بروز سازی", "actionPashtoName": "اوسمهالول",
            "actionEnglishDescription": "This allows User to update a service section withen a department",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا یک بخش خدمات را در یک دیپارتمنت بروز سازد",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی  تر څو په یوه ډیپارټمنټ کی د خدماتو یو څانګه اوسمهال کړی",
            "permissionName": "/services/update"
          },

          {
            "actionEnglishName": "delete", "actionDariName": "حذف", "actionPashtoName": "ړنګول",
            "actionEnglishDescription": "This allows User to delete a service section withen a department",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا یک بخش خدمات را از یک دیپارتمنت حذف نماید",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی  تر څو په یوه ډیپارټمنټ کی د خدماتو یو څانګه ړنګ کړی",
            "permissionName": "/services/delete"
          },

          {
            "actionEnglishName": "listing", "actionDariName": "لست نمودن", "actionPashtoName": "لړلیک",
            "actionEnglishDescription": "This allows User to show list of services  withen a department",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا بخش های خدمات در یک دیپارتمنت را لیست نماید",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی  تر څو په یوه ډیپارټمنټ کی  خدماتو  څانګی لیست کی وښایي ",
            "permissionName": "/services/index"
          },

          {
            "actionEnglishName": "show", "actionDariName": "نشان دادن", "actionPashtoName": "ښودل",
            "actionEnglishDescription": "This allows User to show details of a service  withen a department",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا جزئیات یک بخش خدمات را در یک دیپارتمنت نشان دهد",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی  تر څو په یوه ډیپارټمنټ کی د خدماتو یو څانګه وښایي ",
            "permissionName": "/services/show"
          }
        ]
      },

      {
        "moduleEnglishName": "Forms",
        "moduleDariName": "فورمه ها",
        "modulePashtoName": "فورمې",
        "modulePath": "app/forms",
        "actions": [
          {
            "actionEnglishName": "Create", "actionDariName": "ایجاد", "actionPashtoName": "جوړول",
            "actionEnglishDescription": "This allows User to create a form  withen a service",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا یک فورمه را در یک بخش خدمات ایجاد نماید",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی  تر څود خدماتو په یوه څانګه کې یوه فورمه جوړه کړی",
            "permissionName": "/forms/create"
          },

          {
            "actionEnglishName": "Update", "actionDariName": "بروز سازی", "actionPashtoName": "اوسمهالول",
            "actionEnglishDescription": "This allows User to update  a form  withen a service",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا یک فورمه را در یک بخش خدمات بروز سازد",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی   تر څود خدماتو په یوه څانګه کې یوه فورمه اوسمهال کړی",
            "permissionName": "/forms/update"
          },

          {
            "actionEnglishName": "delete", "actionDariName": "حذف", "actionPashtoName": "ړنګول",
            "actionEnglishDescription": "This allows User to delete  a form  withen a service",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا یک فورمه را در یک بخش خدمات حذف نماید",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی   تر څود خدماتو په یوه څانګه کې یوه فورمه ړنګه کړی",
            "permissionName": "/forms/delete"
          },

          {
            "actionEnglishName": "listing", "actionDariName": "لست نمودن", "actionPashtoName": "لړلیک",
            "actionEnglishDescription": "This allows User to show list of forms  withen a service",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا  فورمه ها را در یک بخش خدمات را لیست نماید",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی  تر څود خدماتو په یوه څانګه کې شته فورمې په یوه لیست کی وښایي ",
            "permissionName": "/forms/index"
          },

          {
            "actionEnglishName": "show", "actionDariName": "نشان دادن", "actionPashtoName": "ښودل",
            "actionEnglishDescription": "This allows User to show details of a form  withen a service",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا جزئیات یک فورمه را در یک بخش خدمات نشان دهد",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی  تر څود خدماتو په یوه څانګه کې یوه فورمه وښایي ",
            "permissionName": "/forms/show"
          }
        ]
      },

      {
        "moduleEnglishName": "ّFields",
        "moduleDariName": "ستون ها",
        "modulePashtoName": "کالمونه",
        "modulePath": "app/fields",
        "actions": [
          {
            "actionEnglishName": "Create", "actionDariName": "ایجاد", "actionPashtoName": "جوړول",
            "actionEnglishDescription": "This allows User to add a field in a created form",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا یک ستون را در یک فورم ایجاد نماید",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی تر څو په یوه فورمه کی یو کالم اضافه کړی",
            "permissionName": "/fields/create"
          },

          {
            "actionEnglishName": "Update", "actionDariName": "بروز سازی", "actionPashtoName": "اوسمهالول",
            "actionEnglishDescription": "This allows User to update  a field in a created form",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا یک ستون را در یک فورم بروز سازد",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی  تر څو په یوه فورمه کی یو کالم اوسمهال کړی",
            "permissionName": "/fields/update"
          },

          {
            "actionEnglishName": "delete", "actionDariName": "حذف", "actionPashtoName": "ړنګول",
            "actionEnglishDescription": "This allows User to delete  a field in a created form",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا یک ستون را در یک فورم حذف نماید",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی تر څو په یوه فورمه کی یو کالم ړنګ کړی",
            "permissionName": "/fields/delete"
          },

          {
            "actionEnglishName": "listing", "actionDariName": "لست نمودن", "actionPashtoName": "لړلیک",
            "actionEnglishDescription": "This allows User to show list of fields in a created form",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا  ستون ها را در یک فورم به شکل یک لیست نشان دهد",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی  تر څو په یوه فورمه کی  کالمونه په لیست کی وښایي ",
            "permissionName": "/fields/index"
          },

          {
            "actionEnglishName": "show", "actionDariName": "نشان دادن", "actionPashtoName": "ښودل",
            "actionEnglishDescription": "This allows User to show details of  a field in a created form",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا جزئیات یک ستون را در یک فورمه نشان دهد",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی  تر څو په یوه فورمه کی یو کالم وښایي ",
            "permissionName": "/fields/show"
          }
        ]
      },

      {
        "moduleEnglishName": "Validations",
        "moduleDariName": "اعتبار سنچ ها",
        "modulePashtoName": "اعتبار سنجونه",
        "modulePath": "app/validations",
        "actions": [
          {
            "actionEnglishName": "Create", "actionDariName": "ایجاد", "actionPashtoName": "جوړول",
            "actionEnglishDescription": "This allows User to add a validation for a created field",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تااعتبار سنج را برای یک ستون در یک فورم ایجاد نماید",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی تر څو د یو فورمی یو ستون ته اعتبار سنجونه اضافه کړی",
            "permissionName": "/validations/create"
          },

          {
            "actionEnglishName": "Update", "actionDariName": "بروز سازی", "actionPashtoName": "اوسمهالول",
            "actionEnglishDescription": "This allows User to update  a validation for a created field",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد  تااعتبار سنج را برای یک ستون در یک فورم بروز سازد",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی تر څو د یو فورمی یو ستون لپاره اعتبار سنجونه اوسمهال کړی",
            "permissionName": "/validations/update"
          },

          {
            "actionEnglishName": "delete", "actionDariName": "حذف", "actionPashtoName": "ړنګول",
            "actionEnglishDescription": "This allows User to delete a validation for a created field",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد  تااعتبار سنج را برای یک ستون در یک فورم حذف نماید",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی تر څو یوې فورمه کی د یو ستون اعتبار سنجونه  ړنګ کړی",
            "permissionName": "/validations/delete"
          },

          {
            "actionEnglishName": "listing", "actionDariName": "لست نمودن", "actionPashtoName": "لړلیک",
            "actionEnglishDescription": "This allows User to show list of validations for a created field",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا  فورمه ها را در یک بخش خدمات در یک لیست نشان دهد",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی  تر څود خدماتو په یوه فورمه کی د یو ستون لپاره ورکړل شوی اعتبار سنجونه لیست کی وښایي ",
            "permissionName": "/validations/index"
          },

          {
            "actionEnglishName": "show", "actionDariName": "نشان دادن", "actionPashtoName": "ښودل",
            "actionEnglishDescription": "This allows User to show details of a validation for a created field",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا جزئیات اعتبار سنج را برای یک ستون در یک فورم نشان دهد   ",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی  تر څو په یوه فورمه کی د یو ستون لپاره ورکړل شوی یو اعتبار سنج وښایي ",
            "permissionName": "/validations/show"
          }
        ]
      },

      {
        "moduleEnglishName": "Applications",
        "moduleDariName": "درخواستی ها",
        "modulePashtoName": "غوښتنلیکونه",
        "modulePath": "app/applications",
        "actions": [
          {
            "actionEnglishName": "Create", "actionDariName": "ایجاد", "actionPashtoName": "جوړول",
            "actionEnglishDescription": "This allows User to fill and submit an application form",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا یک درخواستی را خانه پری نموده و ارسال نماید",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی تر څو د یو فورمی یو ستون ته اعتبار سنجونه اضافه کړی",
            "permissionName": "/applications/create"
          },

          {
            "actionEnglishName": "Update", "actionDariName": "بروز سازی", "actionPashtoName": "اوسمهالول",
            "actionEnglishDescription": "This allows User to update an application form",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا یک درخواستی را بروز سازد",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی تر څو د یو فورمی یو ستون لپاره اعتبار سنجونه اوسمهال کړی",
            "permissionName": "/applications/update"
          },

          {
            "actionEnglishName": "delete", "actionDariName": "حذف", "actionPashtoName": "ړنګول",
            "actionEnglishDescription": "This allows User to delete an application form",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهدتا یک درخواستی را حذف نماید",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی تر څو یوې فورمه کی د یو ستون اعتبار سنجونه  ړنګ کړی",
            "permissionName": "/applications/delete"
          },

          {
            "actionEnglishName": "listing", "actionDariName": "لست نمودن", "actionPashtoName": "لړلیک",
            "actionEnglishDescription": "This allows User show list of application forms",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا  درخواستی ها را در یک لیست نشان دهد",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی  تر څود خدماتو په یوه فورمه کی د یو ستون لپاره ورکړل شوی اعتبار سنجونه لیست کی وښایي ",
            "permissionName": "/applications/index"
          },

          {
            "actionEnglishName": "show", "actionDariName": "نشان دادن", "actionPashtoName": "ښودل",
            "actionEnglishDescription": "This allows User to show details of an application form",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا جزئیات یک درخواستی را نشان دهد",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی  تر څو په یوه فورمه کی د یو ستون لپاره ورکړل شوی یو اعتبار سنج وښایي ",
            "permissionName": "/applications/show"
          }
        ]
      },

      {
        "moduleEnglishName": "Users",
        "moduleDariName": "کاربران",
        "modulePashtoName": "کارونکي",
        "modulePath": "app/users",
        "actions": [
          {
            "actionEnglishName": "Create", "actionDariName": "ایجاد", "actionPashtoName": "جوړول",
            "actionEnglishDescription": "This allows User to create a user account",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا یک حساب کاربر را ایجاد نماید",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی تر څو د کارن یو حساب جوړ کړي",
            "permissionName": "/users/create"
          },

          {
            "actionEnglishName": "Update", "actionDariName": "بروز سازی", "actionPashtoName": "اوسمهالول",
            "actionEnglishDescription": "This allows User to update a user account",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا یک حساب کاربر را بروز سازد",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی تر څو د کارن یو حساب اوسمهال کړی",
            "permissionName": "/users/update"
          },

          {
            "actionEnglishName": "delete", "actionDariName": "حذف", "actionPashtoName": "ړنګول",
            "actionEnglishDescription": "This allows User to delete a user account",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا یک حساب کابر را حذف نماید",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی تر څو د کارن یو حساب ړنګ کړی",
            "permissionName": "/users/delete"
          },

          {
            "actionEnglishName": "listing", "actionDariName": "لست نمودن", "actionPashtoName": "لړلیک",
            "actionEnglishDescription": "This allows User show list of user accounts",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تاحساب های کاربران را در یک لیست نشان دهد",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی  تر څود کارونکو د حسابونو لست وګوری ",
            "permissionName": "/users/index"
          },

          {
            "actionEnglishName": "show", "actionDariName": "نشان دادن", "actionPashtoName": "ښودل",
            "actionEnglishDescription": "This allows User to show details of a user account",
            "actionDariDescription": "این بخش برای کاربر اجازه میدهد تا معلومات جزئیات یک حساب کاربر را نشان دهد",
            "actionPasthoDescription": "دغه برخه یو کارن ته اجازه ورکوی چی د یو کارن د حساب معلومات وګوری ",
            "permissionName": "/users/show"
          }
        ]
      }
    ]
    return permissions;
  }

  can(permissionName: string): Boolean {
    let credentials = this._credential.credentials;
    let user_can_perform: boolean = false;
    this.setAdminOrg();
    if (credentials.roles.length != 0) {
      credentials.roles.forEach(element => {
        if (element.name == "super_admin") {
          user_can_perform = true;
        }
        if (element.name == "admin") {
          if (permissionName.includes("/organizations/create") || permissionName.includes("organizations")) {
            user_can_perform = false;
          } else {
            user_can_perform = true;
            this.userOrgId = credentials.organization_id;
          }
        }
        this.userOrgId = credentials.organization_id;
      });
    }
    let userCurrentPermissions: any = localStorage.getItem("permissions");
    
    if (userCurrentPermissions!=null && userCurrentPermissions.length > 0) {
      if (userCurrentPermissions.indexOf(permissionName) !== -1) {
        user_can_perform = true;
      }
    }
    return user_can_perform;
  }

  hasRole(role: string): boolean {

    let credentials = this._credential.credentials;
    let hasRole: boolean = false;

    if (credentials.roles.length != 0) {
      credentials.roles.forEach(element => {
        if (element.name == role) {
          hasRole = true;
        }
      });
    }
    return hasRole;
  }


  canSeeModule(modulePermission: string[]): Boolean {

    if (!this._isPublic) {
      let credentials = this._credential.credentials;
      let user_can_perform: boolean = false;
      this.setAdminOrg();

      if (credentials.roles.length != 0) {
        credentials.roles.forEach(element => {
          if (element.name == "super_admin") {
            user_can_perform = true;
          }
          if (element.name == "admin") {
            if (modulePermission.includes("/organizations/create")) {
              user_can_perform = false;
            } else {
              user_can_perform = true;
            }
          }
        });

        let localStoragePermissoins: any = localStorage.getItem("permissions");
        if (localStoragePermissoins != null) {
          this.userCurrentPermissions = localStoragePermissoins.split(',');
          modulePermission.forEach(element => {
            if (this.userCurrentPermissions.indexOf(element) !== -1) {
              user_can_perform = true;
            }
          });
        }
      }
      return user_can_perform;
    }
    return true;
  }

  setAdminOrg() {
    let userCredentails = JSON.parse(localStorage.getItem("credentials"));
    this._adminOrgId = userCredentails.organization_id;
  }

  get getAdminOrg() {
    let userCredentails = JSON.parse(localStorage.getItem("credentials"));
    return userCredentails.organization_id;
  }
}

