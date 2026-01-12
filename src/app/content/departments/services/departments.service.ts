import { Injectable } from "@angular/core";
import { ApiService } from "app/core";
import { Observable } from "rxjs";
import { ToastrService } from "ngx-toastr";
import { TranslateService } from "@ngx-translate/core";
import { environment } from "environments/environment";

const routes = {
  all: () => `/admin/departments`,
  findByOrganization: (id: string) =>
    `/admin/departments?organization_id=${id}`,
  findOne: (id: string) => `/admin/departments/${id}`,
  create: () => "/admin/departments",
  update: (id: string) => `/admin/departments/${id}`,
  delete: (id: string) => `/admin/departments/${id}`,
};

@Injectable({
  providedIn: "root",
})
export class DepartmentService {
  positionClass: string;
  _orgId: any;
  org: any;
  constructor(
    private _api: ApiService,
    private _toastr: ToastrService,
    private _translate: TranslateService
  ) {
    this.positionClass =
      this._translate.currentLang == "en"
        ? "toast-top-right"
        : "toast-top-left";
  }


  setOrgId(orgId){
    this._orgId = orgId;
  }

  get orgId(){
    return this._orgId;
  }

  setOrg(org){
      this.org = org;
  }

  get getOrg(){
    return this.org;
  }

  getAll(): Observable<any[]> {
    return this._api.get<any>(routes.all());
  }
  getById(id: string): Observable<any[]> {
    return this._api.get<any>(routes.findOne(id));
  }
  getByOrganization(id: string): Observable<any[]> {
    return this._api.get<any>(routes.findByOrganization(id));
  }
  addDepartment(dep: any): Observable<any> {
    return this._api.postWithToken<any>(routes.create(), dep);
  }
  updateDepartment(dep: any): Observable<any> {
    return this._api.putWithToken<any>(routes.update(dep.id), dep);
  }
  deleteDepartment(id: string): Observable<any> {
    return this._api.deleteById<any>(routes.delete(id));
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
  goHome() {}
}
