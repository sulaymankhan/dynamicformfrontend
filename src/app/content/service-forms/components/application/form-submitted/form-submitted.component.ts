import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { OrganizationService } from 'app/content/organizations/services/organization.service';
import { ServiceFormsService } from 'app/content/service-forms/services/serviceForms.service';
import { TranslateService } from '@ngx-translate/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RedirectService } from 'app/core/services/redirect.service';
import { BaseFormComponent, LanguageService } from 'app/core';
import { Subscription } from 'rxjs';
import { LayoutService } from 'app/core/services/layout.service';
import {environment} from '../../../../../../environments/environment';

@Component({
  selector: 'app-form-submitted',
  templateUrl: './form-submitted.component.html',
  styleUrls: ['./form-submitted.component.scss']
})
export class FormSubmittedComponent extends BaseFormComponent implements OnInit {

  questions: any;
  organization: any;
  department: any;
  form_info: any;
  formId: string;
  combine: any;
  mix_id: any;
  reference_no: any;
  language: any;
  selectedLanguage: any;
  currentLang = "en";
  placement = "bottom";
  public isCollapsed = false;
  public config: any = {};
  public languages: any = [];
  layoutSub: Subscription;
  direction: string;
  public env:any;

  constructor(
    private formBuilder: FormBuilder,
    private _organization: OrganizationService,
    private _serviceForms: ServiceFormsService,
    public _translate: TranslateService,
    private activatedRoute: ActivatedRoute,
    private _redirect: RedirectService,
    private router: Router,
    private _language: LanguageService,
    private _layout: LayoutService,
  ) {
    super();

    this.combine = this.activatedRoute.snapshot.paramMap.get('id');
    this.mix_id = this.combine.split("-");
    this.reference_no = this.mix_id[1];
    this.formId = this.mix_id[0];
    this.formId && this.getFormDetails(this.formId);

    this.languages = this._language.getLanguages;
    this.selectedLanguage = this._language.getSelectedLanguage;
    this.changeLanguage(this.selectedLanguage); 
    this.env = environment;
  }

  ngOnInit(): void {
    
  }

  getFormDetails(id: string) {
    this.isLoading = true;
    this._serviceForms.getFormById(id).subscribe(
      (data: any) => {
        this.isLoading = false;
        data.elements.sort((a, b) => {
          return a.field_order - b.field_order;
        });
        if (data.length == 0) {
          this._serviceForms.warningMessage("No form found!", "Not found!");
        } else {
          this.organization = data.organization;
          this.department = data.department;
          this.form_info = data.form;
          this.questions = data.elements;
          
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  /**
 * 
 * @param language 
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
