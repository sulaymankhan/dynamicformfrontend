import { Component, OnDestroy, OnInit } from "@angular/core";
// import { CredentialsService } from '@app/core/authentication/credentials.service';
// import { RedirectService } from '@app/core/services/redirect.service';
import { Subscription } from "rxjs";
import { LayoutService } from "app/core/services/layout.service";
import { CredentialsService, LanguageService } from "app/core";
import { RedirectService } from "app/core/services/redirect.service";

@Component({
  selector: "prx-auth-shell",
  templateUrl: "./auth-shell.component.html",
  styleUrls: ["./auth-shell.component.scss"],
})
export class AuthShellComponent implements OnInit, OnDestroy {
  error: string;
  layoutSub: Subscription;
  direction: "ltr";

  constructor(
    private _layout: LayoutService,
    private _credential: CredentialsService,
    private _redirect: RedirectService,
    private _language: LanguageService
  ) {
    this.layoutSub = _layout.changeDirectionEmitted$.subscribe((direction) => {
      this.direction = direction;
    });
    if (this._credential.isAuthenticated()) {
      this.redirect();
    }
  }
  ngOnInit() {}
  ngOnDestroy() {
    if (this.layoutSub) {
      this.layoutSub.unsubscribe();
    }
  }
  redirect() {
    this._redirect.toOrganization();
  }
}
