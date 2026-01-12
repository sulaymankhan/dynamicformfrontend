import { Injectable, Injector } from "@angular/core";
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
} from "@angular/common/http";
import { Observable } from "rxjs";
import { catchError } from "rxjs/operators";

import { environment } from "environments/environment";
import { Logger } from "../logger.service";
import { AuthenticationService } from "app/core";
import { Router } from "@angular/router";

const log = new Logger("ErrorHandlerInterceptor");

/**
 * Adds a default error handler to all requests.
 */
@Injectable({
  providedIn: "root",
})
export class ErrorHandlerInterceptor implements HttpInterceptor {
  private authenticationService: AuthenticationService;
  private router: Router;
  constructor(private injector: Injector) {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    this.authenticationService = this.injector.get(AuthenticationService);
    this.router = this.injector.get(Router);
    return next
      .handle(request)
      .pipe(catchError((error) => this.errorHandler(error)));
  }

  // Customize the default error handler here if needed
  private errorHandler(response: any): Observable<any> {
    if (!environment.production) {
      // Do something with the error
      log.error("Request error", response);
    }
    if (response.status === 401 && response.statusText === "Unauthorized") {
      this.logout();
    }

    throw response;
  }
  /**
   * Logs out the user and clear credentials.
   * @return True if the user was logged out successfully.
   */
  logout() {
    this.authenticationService
      .logoutWithoutToken()
      .subscribe(() => this.redirect());
  }

  redirect() {
    this.router.navigate(["/login"], { replaceUrl: true });
  }
}
