import { TranslateService } from '@ngx-translate/core';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../core/api/api.service';
import { ToastrService } from 'ngx-toastr';


const routes = {
  all: () => `/public/organizations`,
  depsByOrgId: (id: string) =>  `/public/departments?organization_id=${id}`,
  findFormById: (id: string) => `/getElementsByFormId/${id}`,
  formsByDepId: (id: string) => `/public/forms?department_id=${id}`,
  addApplication: () => `/applications`
};

@Injectable({
  providedIn: 'root'
})
export class PubliFormsService {
  positionClass: string;

  constructor(
    private _api: ApiService,
    private _translate: TranslateService,
    private _toastr: ToastrService,) 
  { 
    this.positionClass =
      this._translate.currentLang == "en"
        ? "toast-top-right"
        : "toast-top-left";
  }


  getOrganizations(): Observable<any[]> {
      return this._api.getWithoutToken<any>(routes.all());
    }
    getDepartments(id): Observable<any[]> {
      return this._api.getWithoutToken<any>(routes.depsByOrgId(id));
    }
    getForms(id):Observable<any[]> {
      return this._api.getWithoutToken<any>(routes.formsByDepId(id));
    }
    getFormById(id: string): Observable<any[]> {
      return this._api.getWithoutToken<any>(routes.findFormById(id));
    }
    addApplication(application: any): Observable<any> {
      return this._api.post<any>(routes.addApplication(), application);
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
