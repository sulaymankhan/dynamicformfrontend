import { Component, ViewChild } from "@angular/core";
import { NgForm } from "@angular/forms";
import { Router, ActivatedRoute } from "@angular/router";
import { TranslateService } from "@ngx-translate/core";
import { AuthenticationService, LanguageService } from "app/core";
import { LayoutService } from "app/core/services/layout.service";

@Component({
  selector: "app-forgot-password",
  templateUrl: "./auth-forgot-password.component.html",
  styleUrls: ["./auth-forgot-password.component.scss"],
})
export class AuthForgotPasswordComponent {
  @ViewChild("f") forogtPasswordForm: NgForm;
  private languages: any = [];
  private selectedLanguage: any;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public _translate: TranslateService,
    private layoutService: LayoutService,
    private _authentication: AuthenticationService,
    private _language: LanguageService
  ) {
    this.selectedLanguage = this._language.getSelectedLanguage;
    this.changeLanguage(this.selectedLanguage);
  }

  // On submit click, reset form fields
  onSubmit() {
    this.forogtPasswordForm.reset();
  }

  // On login link click
  onLogin() {
    this.router.navigate(["login"], { relativeTo: this.route.parent });
  }

  // On registration link click
  onRegister() {
    this.router.navigate(["register"], { relativeTo: this.route.parent });
  }

  changeLanguage(language: any) {
    this._translate.use(language.shortForm);
    this._language.setSelectedLanguage(language);
    this.selectedLanguage = language;
    this.setDirection(this.selectedLanguage.shortForm);
  }
  setDirection(langShortForm: string) {
    if (langShortForm == "ps" || langShortForm == "da") {
      this.layoutService.emitDirectionChange("rtl");
    }
    if (langShortForm == "en") {
      this.layoutService.emitDirectionChange("ltr");
    }
  }
}
