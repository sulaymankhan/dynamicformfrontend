import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ApiService } from 'app/core';
import { ToastrService } from 'ngx-toastr';
import { Observable } from 'rxjs';

const routes = {
  all: () => `/system/dashboard`,
  getAdminAll: () => `/system/adminDashboard`,
  statisticByFormId: (fId) => `/system/statisticByFormId/${fId}`
};

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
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
  getAdminAll(): Observable<any[]> {
    return this._api.get<any>(routes.getAdminAll());
  }
  statisticByFormId($fId): Observable<any[]> {
    return this._api.get<any>(routes.statisticByFormId($fId));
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
}
