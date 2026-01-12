import { Component, OnInit, ViewChild } from "@angular/core";
import { FormBuilder, Validators } from "@angular/forms";

import { Router, ActivatedRoute, Params } from "@angular/router";
import { TranslateService } from "@ngx-translate/core";
import { UserService } from "app/content/users/services/users.service";
import {
  AuthenticationService,
  BaseFormComponent,
  CredentialsService,
  Logger,
} from "app/core";
import { ConfigService } from "app/core/services/config.service";
import { LanguageService } from "app/core/services/language.service";
import { LayoutService } from "app/core/services/layout.service";
import { RedirectService } from "app/core/services/redirect.service";
import { finalize } from "rxjs/operators";

const log = new Logger("Login");

@Component({
  selector: "app-login-page",
  templateUrl: "./auth-login.component.html",
  styleUrls: ["./auth-login.component.scss"],
})
export class AuthLoginComponent extends BaseFormComponent implements OnInit {
  public languages: any = [];
  public selectedLanguage: any;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public _translate: TranslateService,
    private layoutService: LayoutService,
    private _config: ConfigService,
    private _redirect: RedirectService,
    private formBuilder: FormBuilder,
    private _credential: CredentialsService,
    private _authentication: AuthenticationService,
    private _language: LanguageService,
    private _userService: UserService
  
  ) {
    super();
    this.languages = this._language.getLanguages;
    this.selectedLanguage = this._language.getSelectedLanguage;
    this.changeLanguage(this.selectedLanguage);
    this.createForm();
  }

  ngOnInit() {}
  /**
   * Logs-in the user
   * @param form The form value: user + password
   */
   login({ valid, value }: { valid: boolean; value: any }) {
    if (valid) {
      this.isLoading = true;

      this._authentication
        .login(value)
        .pipe(
          finalize(() => {
            this.form.markAsPristine();
            this.isLoading = false;
          })
        )
        .subscribe(
          (credentials) => {
            log.debug(`${credentials.username} successfully logged in`);
            this._credential.setCredentials(credentials);
            this.route.queryParams.subscribe((params) => this.redirect(params));
            this._userService.getUserPermissions(this._credential.getId).subscribe(
              (permissions: any) => {
                if (permissions.length != 0) {
                  localStorage.setItem("permissions", permissions);
                }
              }, (err: any) => { console.log("get user permissions error",err); });

          },
          (error) => {
            log.debug(`Login error: ${error}`);
            console.log("the login error", this.error);
            this.error = error.error.messages[0];
          }
        );
    }
  }

  changeLanguage(language: any) {
    this._translate.use(language.shortForm);
    this._language.setSelectedLanguage(language);
    this.selectedLanguage = language;
    this.setDirection(this.selectedLanguage.shortForm);
  }
  setDirection(langShortForm: string) {
    if (langShortForm == "ps" || langShortForm == "fa") {
      this.layoutService.emitDirectionChange("rtl");
    }
    if (langShortForm == "en") {
      this.layoutService.emitDirectionChange("ltr");
    }
  }
  private createForm() {
    this.form = this.formBuilder.group({
      username: ["", Validators.required],
      password: ["", Validators.required],
    });
  }
  redirect(params: Params) {
    if (params.redirect) {
      this._redirect.to(params.redirect, { replaceUrl: true });
    } else {
      if(this._userService.hasRole('super_admin')){
        this._redirect.toDashboard();
      }else{
        this._redirect.toAdminDashboard();
      }
    }
  }
 
}
