import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ApiService } from 'app/core';
import { ToastrService } from 'ngx-toastr';
import { Observable } from 'rxjs';



const routes = {
  all: () => `/users/getEvents`,
  create: () => "/users/updateEvent",
  searchByQuery: (q) => `/users/getEventByAppId/${q}`
};


@Injectable({
  providedIn: 'root'
})
export class ApplicationEventService {
  positionClass: string;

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

  searchByQuery(q:any):  Observable<any[]>{
    return this._api.get<any>(routes.searchByQuery(q));
      
  }

  
  addEvent(e: any): Observable<any> {
    return this._api.postWithToken<any>(routes.create(), e);
  }





  //messages for toasters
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
