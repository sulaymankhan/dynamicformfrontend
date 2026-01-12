import {
  Component,
  Output,
  EventEmitter,
  OnDestroy,
  OnInit,
  AfterViewInit,
} from "@angular/core";
import { TranslateService } from "@ngx-translate/core";
import { LayoutService } from "app/core/services/layout.service";
import { Subscription } from "rxjs";
import { ConfigService } from "app/core/services/config.service";
import { LanguageService } from "app/core/services/language.service";
import {
  AuthenticationService,
  BaseFormComponent,
  CredentialsService,
} from "app/core";
import { Router } from "@angular/router";
import { RedirectService } from "app/core/services/redirect.service";

@Component({
  selector: "app-navbar",
  templateUrl: "./navbar.component.html",
  styleUrls: ["./navbar.component.scss"],
})
export class NavbarComponent
  extends BaseFormComponent
  implements OnInit, AfterViewInit, OnDestroy {
  currentLang = "en";
  toggleClass = "ft-maximize";
  placement = "bottom-right";
  public isCollapsed = true;
  layoutSub: Subscription;
  @Output()
  toggleHideSidebar = new EventEmitter<Object>();

  public config: any = {};
  public languages: any = [];
  public selectedLanguage: any;

  constructor(
    public _translate: TranslateService,
    private _layout: LayoutService,
    private _config: ConfigService,
    private _language: LanguageService,
    private _authentication: AuthenticationService,
    private _credentials: CredentialsService,
    private _redirect: RedirectService,
    private router: Router
  ) {
    super();
    this.languages = this._language.getLanguages;
    this.selectedLanguage = this._language.getSelectedLanguage;
    this.changeLanguage(this.selectedLanguage);
  }

  ngOnInit() {}

  ngAfterViewInit() {}

  ngOnDestroy() {
    if (this.layoutSub) {
      this.layoutSub.unsubscribe();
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
      this._layout.emitDirectionChange("rtl");
    }
    if (langShortForm == "en") {
      this._layout.emitDirectionChange("ltr");
    }
  }

  ToggleClass() {
    if (this.toggleClass === "ft-maximize") {
      this.toggleClass = "ft-minimize";
    } else {
      this.toggleClass = "ft-maximize";
    }
  }

  toggleSidebar() {
    const appSidebar = document.getElementsByClassName("app-sidebar")[0];
    if (appSidebar.classList.contains("hide-sidebar")) {
      this.toggleHideSidebar.emit(false);
    } else {
      this.toggleHideSidebar.emit(true);
    }
  }

  logout() {
    if (this._credentials.isAuthenticated) {
      this._authentication.logout();
      this._redirect.toLogin();
    }
  }
  isAuthenticated(){
    // return this._authentication.isAuthenticated;
    if(localStorage.getItem('credentials')!=null){
      return true;
    }
    return false;
  }
}
