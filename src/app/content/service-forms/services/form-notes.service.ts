import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ApiService } from 'app/core';
import { ToastrService } from 'ngx-toastr';
import { Observable, Subject } from 'rxjs';

const routes = {
  all: (id: string) => `/users/notes?formdata_id=${id}`,
  createNote: () => `/users/notes`,
  deleteNote: (id: string) => `/users/notes/${id}`,
  updateNote: (id: string) => `/users/notes/${id}`
};
@Injectable({
  providedIn: 'root'
})
export class FormNotesService {
  app_id: any;
  positionClass: string;
  private emitFormCRUD = new Subject<any>();

  emitFormCrudChange(change: any) {
    this.emitFormCRUD.next(change);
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


// functions for crud operations of notes
  addNote(note: any): Observable<any> {
    return this._api.postWithToken<any>(routes.createNote(), note);
  }
  getNotesByApplicationId(id: any) {
    return this._api.get<any>(routes.all(id));
  }
  deleteNote(id: any) {
    return this._api.deleteById<any>(routes.deleteNote(id));
  }
  updateNote(note: any) {
    return this._api.putWithToken<any>(routes.updateNote(note._id), note);
  }
 


  setAppId(id: any) {
    this.app_id = id;
  }
  get appId() {
    return this.app_id;
  }



  // toaster messages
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
}
