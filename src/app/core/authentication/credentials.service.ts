import { Injectable } from "@angular/core";
import { AuthorizationEntity } from "./authentication.models";

const credentialsKey = "credentials";

/**
 * Provides storage for authentication credentials.
 * The Credentials interface should be replaced with proper implementation.
 */
@Injectable({
  providedIn: "root",
})
export class CredentialsService {
  private _credentials: any | null = null;

  constructor() {
    const savedCredentials = localStorage.getItem(credentialsKey);
    if (savedCredentials) {
      this._credentials = JSON.parse(savedCredentials);
    }
  }

  /**
   * Checks is the user is authenticated.
   * @return True if the user is authenticated.
   */
  isAuthenticated(): boolean {
    return !!this.credentials;
  }

  /**
   * Gets the user credentials.
   * @return The user credentials or null if the user is not authenticated.
   */
  get credentials(): any | null {
    return this._credentials;
  }
  get getId(): string {
    return this._credentials.id;
  }
  get name(): string {
    return this._credentials.name;
  }
  get createdByUser() {
    return {
      id: this.getId,
      name: this.name,
    };
  }
  /**
   * Sets the user credentials.
   * The credentials may be persisted across sessions by setting the `remember` parameter to true.
   * Otherwise, the credentials are only persisted for the current session.
   * @param credentials The user credentials.
   * @param remember True to remember credentials across sessions.
   */
  setCredentials(authorizationEntity?: any) {
    if (authorizationEntity) {
      const credentials = this.createCredentialsFromAuthEntity(
        authorizationEntity
      );
      // const storage = remember ? localStorage : sessionStorage;
      const storage = localStorage;

      storage.setItem(credentialsKey, JSON.stringify(credentials));
      this._credentials = credentials;
    } else {
      this._credentials = null;
      localStorage.removeItem(credentialsKey);
    }
  }

  private createCredentialsFromAuthEntity(authorizationEntity: any) {
    const id = authorizationEntity.user.id;
    const username = authorizationEntity.user.username;
    const name = authorizationEntity.user.name;
    const email = authorizationEntity.user.email;
    const roles = authorizationEntity.user.roles;
    const organization_id = authorizationEntity.user.organization_id;

    return {
      access_token: authorizationEntity.token,
      id: id,
      username: username,
      name: name,
      email: email,
      roles: roles,
      organization_id : organization_id
    };
  }
}
