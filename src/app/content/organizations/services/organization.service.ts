import { Injectable } from "@angular/core";
import { ApiService } from "app/core";
import { Observable } from "rxjs";
import { ToastrService } from "ngx-toastr";
import { TranslateService } from "@ngx-translate/core";
import { environment } from "environments/environment";

const routes = {
  all: () => `/super-admin/organizations`,
  findOne: (id: string) => `/super-admin/organizations/${id}`,
  create: () => "/super-admin/organizations",
  update: (id: string) => `/super-admin/organizations/${id}`,
  delete: (id: string) => `/super-admin/organizations/${id}`,
};


@Injectable({
  providedIn: "root",
})
export class OrganizationService {
  positionClass: string;
  _orgId: any;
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
  getAll(): Observable<any[]> {
    return this._api.get<any>(routes.all());
  }
  getById(id: string): Observable<any[]> {
    return this._api.get<any>(routes.findOne(id));
  }
  addOrganization(org: any): Observable<any> {
    return this._api.postWithToken<any>(routes.create(), org);
  }
  updateOrganization(org: any): Observable<any> {
    return this._api.putWithToken<any>(routes.update(org.id), org);
  }
  deleteOrganization(id: string): Observable<any> {
    return this._api.deleteById<any>(routes.delete(id));
  }

  setOrgId(orgId){
    this._orgId = orgId;
  }
  get orgId(){
    return this._orgId;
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
}
