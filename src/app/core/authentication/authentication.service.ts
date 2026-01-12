import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { ApiService } from "app/core";
import { CredentialsService } from "./credentials.service";
import { HttpClient } from "@angular/common/http";

import { LoginContext, AuthorizationEntity } from "./authentication.models";

/**
 * Provides a base for authentication workflow.
 * The login/logout methods should be replaced with proper implementation.
 */
const routes = {
  validate: () => `/validate`,
  login: () => `/login`,
  logout: () => `/logout`,
  logoutWithoutToken: () => `/logout`,
};

@Injectable({
  providedIn: "root",
})
export class AuthenticationService {
  private loggedIn: boolean;

  get isAuthenticated() {
    return this.loggedIn;
  }

  constructor(
    private _credentials: CredentialsService,
    private _api: ApiService,
    private http: HttpClient
  ) {}

  /**
   * Authenticates the user.
   * @param context The login parameters.
   * @return The user credentials.
   */
  login(context: LoginContext): Observable<AuthorizationEntity> {
    this.loggedIn = true;

    const data: any = this._api.post<AuthorizationEntity>(
      routes.login(),
      context
    );

    return data;
  }

  /**
   * Registers the user.
   * @param context The register parameters.
   * @return The user credentials.
   */
  validate(context: any): Observable<any> {
    const data: any = this._api.post<any>(routes.validate(), context);

    return data;
  }
  /**
   * Logs out the user and clear credentials.
   * @return True if the user was logged out successfully.
   */
  logout() {
    // Customize credentials invalidation here

    // let user = this._credentials.credentials;
    // const data = this._api.delete<any>(routes.logout(), user);
    this._credentials.setCredentials();
    return "logout";
  }

  /**
   * Logs out the user and clear credentials.
   * @return True if the user was logged out successfully.
   */
  logoutWithoutToken(): Observable<any> {
    // Customize credentials invalidation here
    let user = this._credentials.credentials;
    const data = this._api.removeTokenAndLogOut<any>(
      routes.logoutWithoutToken(),
      user
    );
    this._credentials.setCredentials();
    return data;
  }
}
