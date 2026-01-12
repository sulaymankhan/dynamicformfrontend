import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { LanguageService } from 'app/core';
import { ConfigService } from 'app/core/services/config.service';
import { LayoutService } from 'app/core/services/layout.service';

@Component({
  selector: 'app-language-selection',
  templateUrl: './language-selection.component.html',
  styleUrls: ['./language-selection.component.scss']
})
export class LanguageSelectionComponent implements OnInit {

  constructor(
    private config:ConfigService,
    private router:Router,
    public _translate: TranslateService,
    private _layout: LayoutService,
    private _config: ConfigService,
    public _language: LanguageService) { 
    this.config.hideSideMenu();
    this.config.hideTopNav();
    this.config.setMainPanelClass({"main-panel":false,"digital-background":true});
  }

  ngOnInit(): void {
  }



  changeLanguage(language: any) {
    this._translate.use(language.shortForm);
    this._language.setSelectedLanguage(language);
    this.setDirection(language.shortForm);
    this.router.navigateByUrl("/public/home");
  }
  setDirection(langShortForm: string) {
    if (langShortForm == "ps" || langShortForm == "fa") {
      this._layout.emitDirectionChange("rtl");
    }
    if (langShortForm == "en") {
      this._layout.emitDirectionChange("ltr");
    }
  }
}
