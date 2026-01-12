import { Injectable } from '@angular/core';
import { Observable } from "rxjs";
import { ApiService, CredentialsService } from "app/core";
import { ToastrService } from "ngx-toastr";
import { TranslateService } from "@ngx-translate/core";
import { environment } from "environments/environment";

const routes = {
  all: () => `/super-admin/roles`,
  role: (id:any) => `/super-admin/roles?q=${id}`,
  createROle: () => "/super-admin/roles",
  delete: (id) => `/super-admin/roles/${id}`,
  searchByQuery: (q) => `/super-admin/roles?q=${q}`,
  update: (id: string) => `/super-admin/roles/${id}`,
};

@Injectable({
  providedIn: 'root'
})
export class RolesService {

  positionClass: string;

  constructor(
    private _api: ApiService,
    private _translate: TranslateService,
    private _toastr: ToastrService,

  ) {}

  //return all roles
  getAll(): Observable<any[]> {
    return this._api.get<any>(routes.all());
  }

  //delete a user
  deleteRole(id: string): Observable<any> {
    return this._api.deleteById<any>(routes.delete(id));
  }


  //show warning message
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
  
  //show success message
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

  //get specific Role
  getById(id:string): Observable<any[]> {
    return null;
  }

  //search roles   
  searchByQuery(q) {
    return this._api.get(routes.searchByQuery(q));
  }

  //get specific role
  getRole(rId):Observable<any[]>{
      return this._api.get<any>(routes.role(rId));
  }

  //update role
  updateRole(role: any): Observable<any> {
    return this._api.putWithToken<any>(routes.update(role.id), role);
  }

}
