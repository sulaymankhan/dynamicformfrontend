import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { ModelMapper } from "../mapper/model-mapper";
import { CredentialsService } from "app/core/authentication/credentials.service";
import { environment } from "./../../../environments/environment";
import { Logger } from "../logger.service";
const logger = new Logger("ApiService");

@Injectable({
  providedIn: "root",
})
export class ApiService {

  constructor(
    private _credential: CredentialsService,
    private http: HttpClient
  ) {}

  public query<T>(route: string, itemType?: any): Observable<T[]> {
    if (!route) {
      return;
    }

    return (
      this.http
        //.cache()
        .get<T[]>(route, {
          headers: this.assignHeaders(),
        })
        .pipe(
          map((data: T[]) => {
            // Here we process the Mapping attributes or decorators defined in your Class Models
            return data.map((item: T) => {
              return new ModelMapper<T>(itemType).map(item);
            });
          })
        )
    );
  }

  public get<T>(route: string, itemType?: any): Observable<T> {

    if (!route) {
      return;
    }

    return this.http
      .get<T>(this.completeServerUrl(route), {
        headers: this.assignHeaders(),
      })
      .pipe(
        map((data: T) => {
          return data;
        })
      );
  }

  public getWithoutToken<T>(route: string, itemType?: any): Observable<T> {
    if (!route) {
      return;
    }

    return this.http.get<T>(this.completeServerUrl(route)).pipe(
      map((data: T) => {
        return data;
      })
    );
  }

//temporary
  getProvinces<T>(route: string): Observable<any> {
    if (!route) {
      return;
    }

    return this.http.get<T>(this.completeServerUrlProvinces(route)).pipe(
      map((data: T) => {
        return data;
      })
    );
  }

  getDistricts<T>(route: string): Observable<any> {
    if (!route) {
      return;
    }

    return this.http.get<T>(this.completeServerUrlProvinces(route)).pipe(
      map((data: T) => {
        return data;
      })
    );
  }


  public post<T>(route: string, data: any): Observable<T> {
    if (!route) {
      return;
    }
    return this.http.post<T>(this.completeServerUrl(route), data);
  }

  // /**
  //  * 
  //  * @param route for captcha only
  //  * @param data 
  //  */

  // public postCaptcha<T>(route: string, data: any): Observable<T> {
  //   if (!route) {
  //     return;
  //   }
  //   return this.http.post<T>(route, data,{
  //     headers: this.newHeader(),
  //   });
  // }

  // /**
  //  * 
  //  * @param route only for recaptcha
  //  * @param data 
  //  */

  // newHeader(): any {
  //   return new HttpHeaders()
  //     .set("Access-Control-Allow-Origin", "*")
  //     .set("mimeType", "multipart/form-data")
  //     .set("Content-Type", "application/json");   
  // }

  public postWithToken<T>(route: string, data: any): Observable<T> {
    if (!route) {
      return;
    }
    return this.http.post<T>(this.completeServerUrl(route), data, {
      headers: this.assignHeaders(),
    });
  }
  public putWithToken<T>(route: string, data: any): Observable<T> {
    if (!route) {
      return;
    }
    return this.http.put<T>(this.completeServerUrl(route), data, {
      headers: this.assignHeaders(),
    });
  }



  public delete<T>(route: any, data: any): Observable<T> {
    if (!route) {
      return;
    }
    return this.http.delete<T>(`${route}/${data.access_token}/${data.id}`, {
      headers: this.assignHeaders(),
    });
  }
  public deleteById<T>(route: any): Observable<T> {
    if (!route) {
      return;
    }
    return this.http.delete<T>(this.completeServerUrl(route), {
      headers: this.assignHeaders(),
    });
  }
  public removeTokenAndLogOut<T>(route: any, data: any): Observable<T> {
    if (!route) {
      return;
    }
    return this.http.delete<T>(`${route}/${data.access_token}/${data.id}`);
  }
  assignHeaders(): any {
    let credentials = this._credential.credentials;
    return new HttpHeaders()
      .set("Content-Type", "application/json")
      .set("Accept", "application/json")
      .set("Authorization", "Bearer " + credentials.access_token);
  }


  completeServerUrl(route: string) {
    return `${environment.serverUrl}${route}`;
  }


  //for the district and provinces APIs
  completeServerUrlProvinces(route: string) {
    return `${route}`;
  }


}
