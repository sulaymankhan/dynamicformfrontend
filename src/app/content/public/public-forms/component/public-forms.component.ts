import { PubliFormsService } from './../../service/publi-forms.service';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { BaseFormComponent } from '../../../../core/base/base-form-component';
import { finalize } from 'rxjs/operators';
import { TranslateService } from '@ngx-translate/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';
import { LanguageService } from '../../../../core/services/language.service';
import { Subscription } from 'rxjs';
import { LayoutService } from 'app/core/services/layout.service';

@Component({
  selector: 'app-public-forms',
  templateUrl: './public-forms.component.html',
  styleUrls: ['./public-forms.component.scss']
})
export class PublicFormsComponent extends BaseFormComponent implements OnInit {
  orgs: any[];
  deps: any[];
  forms: any[];
  form_code: any;
  language: any;
  selectedOrg: any;
  selectedLanguage: any;
  currentLang = "en";
  placement = "bottom";
  public isCollapsed = false;
  public config: any = {};
  public languages: any = [];
  layoutSub: Subscription;
  direction: string;
  copy: any[] = [];
  copyFlag: string;
  copyFlagText: string = 'Select Organization'
  

  constructor(
    private _pubForm: PubliFormsService,
    private _translate: TranslateService,
    private router:Router,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private _language: LanguageService,
    private _layout: LayoutService,) { 
      super();
      this.languages = this._language.getLanguages;
      this.selectedLanguage = this._language.getSelectedLanguage;
      this.changeLanguage('fa'); 
    }

  ngOnInit(): void {
    this.makeForm();
    this.getOrganizations();
  }
  makeForm() {
   this.form = this.fb.group({
     organization:["",Validators.required],
     department:["",Validators.required],
     form:["",Validators.required]
   });
  }



  getOrganizations() {
      this.isLoading = true;
      this._pubForm
        .getOrganizations()
        .pipe(
          finalize(() => {
            this.isLoading = false;
          })
        )
        .subscribe(
          (data) => {
            if (data.length == 0) {
              this._pubForm.warningMessage("No Org found");
              this.orgs = [];
              this.copy = [];
              this.copyFlag = '';
            } else {
              this.orgs = data;  
              this.copy = data; 
              this.copyFlag = 'org';  
            }
            
          },
          (error) => {
            this.error = error.error.messages[0];
          }
        );
    }

    getOrgName(o){
      return this._translate.currentLang == "en"
                  ? o.english_name
                  : this._translate.currentLang == "ps"
                  ? o.pashto_name
                  : o.dari_name
    }

    changeOrg(s){   
      this.forms = [];
      this.deps = [];
      this.copy = [];
      this.copyFlagText = 'Select Department';
      this.copyFlag = 'form'; 
      if(s){
          this.getDepartments(s);
      }
    }



    getDepartments(id:any) {
      this.isLoading = true;
      this._pubForm
        .getDepartments(id)
        .pipe(
          finalize(() => {
            this.isLoading = false;
          })
        )
        .subscribe(
          (data) => {
            if (data.length == 0) {
              this._pubForm.warningMessage("No deps found");
              this.deps = [];
              this.copy = [];
              this.copyFlag = ''; 
            } else {
              this.deps = data;  
              this.copy = data; 
              this.copyFlag = 'dep';   
            }          
          },
          (error) => {
            this.error = error.error.messages[0];
          }
        );
    }
  
   
    getDepName(d){
      return this._translate.currentLang == "en"
                  ? d.english_name
                  : this._translate.currentLang == "ps"
                  ? d.pashto_name
                  : d.dari_name
    }

 
    changeDep(d){
      console.log("depsps",d);
      
      this.forms = [];  
      this.copyFlagText = 'Select Form';
      if(d){
          this.getForms(d);
      }
      
    }


  getForms(id: any) {
    this.isLoading = true;
    this._pubForm
      .getForms(id)
      .pipe(
        finalize(() => {
          this.isLoading = false;
        })
      )
      .subscribe(
        (data) => {
          if (data.length == 0) {
            this._pubForm.warningMessage("No form found");
            this.forms = [];
            this.copy = [];
            this.copyFlag = ''; 
          } else {
            this.forms = data;  
            this.copy = data;  
            this.copyFlag = 'form';  
          }
          
        },
        (error) => {
          this.error = error.error.messages[0];
        }
      );
  }

  changeForm(f){
    if(f){
        this.form_code = f;
    }
    
  }

  decider(f,el){
    console.log("elellel",el);
    if(f){
        if(f === 'org'){
            //call deps
            this.form.get('organization').setValue(el);
            this.getDepartments(el.id);
            this.copyFlagText = 'Select Department';
        }
        else if(f === 'dep'){
            //call forms
            this.getForms(el.id);
            this.copyFlagText = 'Select Form';
        }else if(f === 'form'){
            //call visit
            this.form_code = el.code;
            this.visitForm();
        }
    }
  }


  visitForm(){
    if(this.form_code){
      this.router.navigate(["/public/forms/formsubmit", this.form_code]);
    }
  }

  // {{'Select'|translate}} {{copyFlag == 'org'?'Organization':copyFlag=='dep'?'Department':copyFlag=='form'?'Form':''}}


  /**
   * 
   * 
   */

  changeLanguage(language: any) {
    this._translate.use(language.shortForm);
    this._language.setSelectedLanguage(language);
    this.selectedLanguage = language;
    this.setDirection(this.selectedLanguage.shortForm);
  }
  setDirection(langShortForm: string) {
    if (langShortForm == "ps" || langShortForm == "fa") {
      this._layout.emitDirectionChange("rtl");
      this.direction = "rtl";
    }
    if (langShortForm == "en") {
      this._layout.emitDirectionChange("ltr");
      this.direction = "ltr";
    }
  }
}
