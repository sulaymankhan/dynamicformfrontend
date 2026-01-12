import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ApiService } from 'app/core';
import { ToastrService } from 'ngx-toastr';
import { Observable } from 'rxjs';


const routes = {
  all: () => `/admin/centers`,
  delete: (id: string) => `/admin/centers/${id}`,
  findByOrganization: (id: string) =>
   `/admin/centers?organization=${id}`,
  // findOne: (id: string) => `/admin/departments/${id}`,
   create: () => "/admin/centers",
   update: (id: string) => `/admin/centers/${id}`,
   getCenterById: (id) => `/admin/centers/show/${id}`,
 
};

@Injectable({
  providedIn: 'root'
})
export class CenterService {

 
 
 
  positionClass: string;
  org: any;
  center: any;

  constructor(private _api: ApiService,
    private _toastr: ToastrService,
    private _translate: TranslateService) {

      this.positionClass =
      this._translate.currentLang == "en"
        ? "toast-top-right"
        : "toast-top-left";
     }

  setOrgId(org){
      this.org = org;
  }
  get getOrg(){
    return this.org;
  }


  setCenter(center: any) {
   this.center = center
  
  }
  get getCenter(){
    return this.center;
  }


  getAll(): Observable<any[]> {
    return this._api.get<any>(routes.all());
  }

  getByOrganization(id: string): Observable<any[]> {
    return this._api.get<any>(routes.findByOrganization(id));
  }
  addCenter(center: any): Observable<any> {
    return this._api.postWithToken<any>(routes.create(), center);
  }
  updateCenter(center: any): Observable<any> {
    return this._api.putWithToken<any>(routes.update(center.id), center);
  }
  deleteCenter(id: string): Observable<any> {
    return this._api.deleteById<any>(routes.delete(id));
  }

  getCenterById(id:any) : Observable<any> {
    return this._api.get<any>(routes.getCenterById(id));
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
