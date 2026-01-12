import { Component, OnInit } from '@angular/core';
import { ActivatedRoute ,ParamMap} from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ApiService } from 'app/core';
import { ConfigService } from 'app/core/services/config.service';
import { LanguageService } from "app/core/services/language.service";
import { LayoutService } from 'app/core/services/layout.service';

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.scss']
})
export class LandingPageComponent implements OnInit {
  public languages: any = [];
  public selectedLanguage: any;
  public services:any=[];
  public query="";
  public organizations:any=[];
  public selected_organization_id:any=false;
  public routes:any=[];

  constructor( private route:ActivatedRoute,private _layout: LayoutService,private _language: LanguageService,public _translate: TranslateService,private _api:ApiService,private _config:ConfigService) {
    this.languages = this._language.getLanguages;
    this.selectedLanguage = this._language.getSelectedLanguage;
    this._config.showSideMenu();
    this._config.showTopNav();
   }

  ngOnInit(): void {
    this.getServices();
    this.routes = [];
    this._config.showSideMenu();
    this._config.showTopNav();
    this._config.setMainPanelClass({'main-panel':true});
    this.route.params.subscribe(params => {
      if(params.hasOwnProperty('id')){

        this.selectOrganization(params['id']);
      }
      
    });
  }

  changeLanguage(language: any) {
    this._translate.use(language.shortForm);
    this._language.setSelectedLanguage(language);
    this.selectedLanguage = language;
    this.setDirection(this.selectedLanguage.shortForm);
  }
  setDirection(langShortForm: string) {
    if (langShortForm == "ps" || langShortForm == "fa") {
      console.log('LAYOUT TO','rtl');
      this._layout.emitDirectionChange("rtl");
    }
    if (langShortForm == "en") {
      this._layout.emitDirectionChange("ltr");
    }
  }

  getServices(){
    this._api.getWithoutToken("/getServices").subscribe((services)=>{
      this.services = services;
      this.setOrganizations();
      if(this.selected_organization_id){
        this.services = this.services.filter(s=>s.org_id==this.selected_organization_id);
      }
      
    },(error)=>{
      console.log('ERROR',error);
    });
  }

  getServiceTranslation(service,a){
    console.log('a',a+"_dari_name");
    if(this.selectedLanguage.shortForm == 'en'){
      return service[a+"_english_name"];
    }
    if(this.selectedLanguage.shortForm == 'fa'){
      return service[a+"_dari_name"];
    }
    if(this.selectedLanguage.shortForm == 'ps'){
      return service[a+"_pashto_name"];
    }
    return '';
  }

  setOrganizations(){
      for( let s of this.services ){
          let orgExists = this.organizations.filter((o:any)=>{ return s.org_id==o.id;});
          console.log('ORGANIZATION EXISTS',orgExists);
          if( orgExists.length == 0 ){
              this.organizations.push({
                id:s.org_id,
                english_name:s.org_english_name,
                dari_name:s.org_dari_name,
                pashto_name:s.org_pashto_name,
                logo:s.org_logo
              });
          } 
      }
      console.log('Organizations',this.organizations);
  }

  getOrganizationName(org){
    if(this.selectedLanguage.shortForm == 'en'){
      return org["english_name"];
    }
    if(this.selectedLanguage.shortForm == 'fa'){
      return org["dari_name"];
    }
    if(this.selectedLanguage.shortForm == 'ps'){
      return org["pashto_name"];
    }
    
  }

  selectOrganization(id){
    if(this.selected_organization_id == id){
      this.selected_organization_id = false;
    }else{
      this.selected_organization_id = id;
    }
    this.getServices();
  }

  isSelected(id){
    return this.selected_organization_id == id;
  }
}
