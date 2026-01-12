import { Injectable } from "@angular/core";
import { ApiService } from "app/core";
import { Observable, Subject } from "rxjs";
import { ToastrService } from "ngx-toastr";
import { TranslateService } from "@ngx-translate/core";
import { environment } from "environments/environment";

const routes = {
  all: () => `/admin/services`,
  findByDepartment: (id: string) => `/admin/services?department_id=${id}`,
  findOne: (id: string) => `/admin/services/${id}`,
  create: () => "/admin/services",
  update: (id: string) => `/admin/services/${id}`,
  delete: (id: string) => `/admin/services/${id}`,
};

@Injectable({
  providedIn: "root",
})
export class DepartmentServicesService {
  positionClass: string;
  _depId: string;
  private emitServiceCRUD = new Subject<any>();
  changeServiceCrudEmitted$ = this.emitServiceCRUD.asObservable();
  emitServiceCrudChange(change: any) {
    this.emitServiceCRUD.next(change);
  }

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
  getByDepartment(id: string): Observable<any[]> {
    return this._api.get<any>(routes.findByDepartment(id));
  }
  addService(service: any): Observable<any> {
    return this._api.postWithToken<any>(routes.create(), service);
  }
  updateService(service: any): Observable<any> {
    return this._api.putWithToken<any>(routes.update(service.id), service);
  }
  deleteService(id: string): Observable<any> {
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
    this._toastr.warning(
      this._translate.instant(message),
      this._translate.instant(type),
      {
        closeButton: true,
        positionClass: this.positionClass,
      }
    );
  }
  setDepartmentId(id: string) {
    this._depId = id;
  }
  get departmentId() {
    return this._depId;
  }
}
