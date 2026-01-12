import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { OrganizationService } from 'app/content/organizations/services/organization.service';
import { PubliFormsService } from 'app/content/public/service/publi-forms.service';
import { ServiceFormsService } from 'app/content/service-forms/services/serviceForms.service';
import { BaseFormComponent, LanguageService } from 'app/core';
import { LayoutService } from 'app/core/services/layout.service';
import { RedirectService } from 'app/core/services/redirect.service';
import { BreadcrumType } from 'app/shared/breadcrum/breadcrum.component';
import { NgxSpinnerService } from 'ngx-spinner';
import { Subscription } from 'rxjs';
import { finalize } from 'rxjs/operators';
import swal from "sweetalert2";
import { Location } from '@angular/common';



@Component({
  selector: 'app-view-form-edit',
  templateUrl: './view-form-edit.component.html',
  styleUrls: ['./view-form-edit.component.scss']
})
export class ViewFormEditComponent extends BaseFormComponent
  implements OnInit {
  questions: any;
  organization: any;
  department: any;
  form_info: any;
  formCode: string;
  formMode: string;
  language: any;
  selectedLanguage: any;
  currentLang = "en";
  placement = "bottom";
  public isCollapsed = false;
  public config: any = {};
  public languages: any = [];
  public formValue: any[] = [];
  layoutSub: Subscription;
  direction: string;
  is_center_required: boolean;
  centers: any = [];
  selectedCenterId:any='';
  isFormValueLoaded = false;
  appId:any;


  constructor(
    private formBuilder: FormBuilder,
    private _organization: OrganizationService,
    private _serviceForms: ServiceFormsService,
    public _translate: TranslateService,
    private activatedRoute: ActivatedRoute,
    private _redirect: RedirectService,
    private router: Router,
    private _pubForm: PubliFormsService,
    private _language: LanguageService,
    private _layout: LayoutService,
    private spinner: NgxSpinnerService,
    private location: Location,
  ) {
    super();
    this.setFormValue();
    this.formCode = this.activatedRoute.snapshot.paramMap.get("form_code");
    this.formCode && this.getFormDetails(this.formCode);
    let formId = this._serviceForms.formId;

    this.languages = this._language.getLanguages;
    this.selectedLanguage = this._language.getSelectedLanguage;
    this.changeLanguage(this.selectedLanguage);
  }

  ngOnInit() {

  }

  public setFormValue() {
    this.formMode = "edit";
    this.appId = this.activatedRoute.snapshot.paramMap.get('appId');
    this._serviceForms.getApplicationByFormId(this.appId).subscribe(
      (application: any) => {
        if (application.length == 0) {
          this._serviceForms.warningMessage("No form found!", "Not found!");
        } else {
          if(application.status.options.allow_public_edit){
            this.formValue = application.data;
            this.isFormValueLoaded = true;
            if(application.center_id!=null){
              this.selectedCenterId=application.center_id;
            }
          }else{
            this.location.back();
          }
        }
      },
      (err: any) => {
        console.log(err);
      }
    );

  }

  getFormDetails(id: string) {
    this.isLoading = true;

    this._pubForm.getFormById(id).subscribe(
      (data: any) => {
        this.isLoading = false;
        data.elements.sort((a, b) => {
          return a.field_order - b.field_order;
        });
        if (data.length != 0) {
          this.organization = data.organization;
          this.department = data.department;
          this.form_info = data.form;
          this.questions = data.elements;
          this.is_center_required = data.form.is_center_required == 1 ? true : false;
          this.centers = data.center;
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  updateApplicationForm(application: any) {
    this.spinner.show();
    this.isLoading = true;
    this.isSubmitting = true;
    let payload = [];
    
    for (let rec in application) {
      if (rec) {
        payload.push({ name: rec, value: application[rec] });
      }
    }
    console.log('before updated the fields',payload);
    this._serviceForms
      .updateApplication(
            {
              data: payload,
              form_id: this.form_info.id,
              lang: this._translate.currentLang,
              recaptchaToken: this._serviceForms.recaptchaToken
            },
            this.appId
        )
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          if (data.reference_no) {
            this.spinner.hide();
            this._translate.get('application_update_success_message').subscribe((message) => {
              this._serviceForms.successMessage(message, 'Update');
            })

          } else {
            this._serviceForms.warningMessage(data.message, "FAIL");
            this.spinner.hide();
          }
        },
        (error: any) => {
          this.error = error.error;
          this.spinner.hide();
        }
      );
  }


  ngOnDestroy() {
    if (this.layoutSub) {
      this.layoutSub.unsubscribe();
    }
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

  private populateForm() {
    // this.form.setValue({

    // });
    console.log("form for update", this.formValue)
  }
}