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


@Component({
  selector: 'app-view-form',
  templateUrl: './view-form.component.html',
  styleUrls: ['./view-form.component.scss']
})
export class ViewFormComponent extends BaseFormComponent
implements OnInit {
questions: any;
organization: any;
department: any;
form_info: any;
formCode: string;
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
  is_center_required: boolean;
  centers: any = [];

constructor(
  private formBuilder: FormBuilder,
  private _organization: OrganizationService,
  private _serviceForms: ServiceFormsService,
  public _translate: TranslateService,
  private activatedRoute: ActivatedRoute,
  private _redirect: RedirectService,
  private router: Router,
  private _pubForm:PubliFormsService,
  private _language: LanguageService,
private _layout: LayoutService,
private spinner:NgxSpinnerService
) {
  super();
  this.formCode = this.activatedRoute.snapshot.paramMap.get("form_code");
  this.formCode && this.getFormDetails(this.formCode);
  let formId = this._serviceForms.formId;

  this.languages = this._language.getLanguages;
  this.selectedLanguage = this._language.getSelectedLanguage;
  this.changeLanguage(this.selectedLanguage); 
 
}



ngOnInit() {
 
}


getFormDetails(id: string) {
  this.isLoading = true;
  this._pubForm.getFormById(id).subscribe(
    (data: any) => {
      this.isLoading = false;
      data.elements.sort((a, b) => {
        return a.field_order - b.field_order;
      });
      if (data.length == 0) {
        this._pubForm.warningMessage("No form found!", "Not found!");
      } else {
        this.organization = data.organization;
        this.department = data.department;
        this.form_info = data.form;
        this.questions = data.elements;
        this.is_center_required = data.form.is_center_required == 1?true:false;
        this.centers = data.center;
        
        console.log('center is the most important here:',data);
      }
    },
    (err: any) => {
      console.log(err);
    }
  );
}

addApplicationForm(application: any) {
  this.spinner.show();
  this.isLoading = true;
  this.isSubmitting = true;
  let payload = [];
  let center_id='';
  console.log("application before payload",application);
 
  for (let rec in application) {
    if (rec && rec!="appointment" && rec!="center_id") {
      payload.push({ name: rec, value: application[rec] });
    }
    if(rec="center_id"){
      center_id= application[rec];
    }
  }

  console.log("final payload",payload);
  this._serviceForms
    .addApplication({
      data: payload,
      form_id: this.form_info.id,
      center_id:center_id,
      lang: this._translate.currentLang,
      recaptchaToken: this._serviceForms.recaptchaToken

    })
    .pipe(
      finalize(() => {
        this.isSubmitting = false;
        this.isLoading = false;
      })
    )
    .subscribe(
      (data: any) => {
      
          if(data.reference_no){
          
            let combine = this.formCode + '-' + data.reference_no;
             this.reference_no=data.reference_no;
            this.router.navigate(['/public/applicationSubmitted',combine]);
            this.spinner.hide();
            this._translate.get('application_submission_success_message').subscribe((message)=>{
              this._serviceForms.successMessage(message);
            })
            
            //set appointment
            if(application['appointment']!=null || application['appointment']!=undefined){
              this.addAppointment(application['appointment']);
            } 
            
          }else{

            this._serviceForms.warningMessage(data.message,"FAIL");
            this.spinner.hide();
            // this.error = this._translate.instant("Form has not been submitted");
          }
      },
      (error: any) => {
        // this.error = error;
        this.error = error.error;
        this.spinner.hide();
      }
    );
}


  addAppointment(appointmentDetails) {
    appointmentDetails.form_reference_no = this.reference_no;
    if (appointmentDetails.appointment_date != null) {
      this._serviceForms
        .addAppointment(appointmentDetails)
        .pipe(
          finalize(() => {
            this.isSubmitting = false;
            this.isLoading = false;
          })
        )
        .subscribe(
          (data: any) => {
           //appointment add successfully
          },
          (error: any) => {
            this.error = error.error;
            this.spinner.hide();
          }
        );
    }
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
}