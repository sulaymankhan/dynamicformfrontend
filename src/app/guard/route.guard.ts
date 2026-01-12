import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { Observable } from 'rxjs';
import { UserService } from 'app/content/users/services/users.service';
import { CredentialsService } from 'app/core';

@Injectable({
  providedIn: 'root'
})
export class RouteGuard implements CanActivate {
  protected routePermissoin: any[] = [];
  constructor(
    private location: Location,
    private _userservice: UserService,
    private credentialsService: CredentialsService,
    private router: Router,
  ) { }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): any {
    let canRoute = false;
    this.routePermissoin = route.data["permission"];
    this.routePermissoin.forEach(element => {
      if (this._userservice.can(element)) {
        canRoute = true;
      }
    });

    if (this.credentialsService.isAuthenticated()) {
      if (canRoute || this._userservice.hasRole('super_admin')) {
        return true;
      }
      else {
        this.location.back();
        return true;
      }
    } else {
      this.router.navigate(['/login'], {
        queryParams: { redirect: state.url },
        replaceUrl: true
      });
    }

  }

}
