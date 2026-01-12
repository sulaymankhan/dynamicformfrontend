import { Component, OnInit, OnChanges } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { FormBuilder, Validators } from "@angular/forms";
import { finalize } from "rxjs/operators";
import { ActivatedRoute } from "@angular/router";
import { BreadcrumType } from "app/shared/breadcrum/breadcrum.component";
import { Router } from "@angular/router";

import { faWindowMaximize } from "@fortawesome/free-regular-svg-icons";
import { ServiceFormsService } from "../../../services/serviceForms.service";
import { Observable } from "rxjs";
import { QuestionBase } from "../base/question-base";
import { OrganizationService } from "app/content/organizations/services/organization.service";
import { TranslateService } from "@ngx-translate/core";
import { RedirectService } from "app/core/services/redirect.service";
import { NgxSpinnerService } from "ngx-spinner";

@Component({
  selector: "app-add-application-form",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddApplicationFormComponent
  extends BaseFormComponent
  implements OnInit {
  questions: any;
  organization: any;
  department: any;
  form_info: any;
  formCode: string;
  breadcrum: BreadcrumType[] = [];
  links: any[] = [];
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
    private spinner:NgxSpinnerService
  ) {
    super();
    this.formCode = this.activatedRoute.snapshot.paramMap.get("formId");
    this.formCode && this.getFormDetails(this.formCode);

    let formId = this._serviceForms.formId;
    this.formCode? this.manageLinks(this.formCode,formId):this.manageLinks();
  }

  ngOnInit() {

    let serId = this._serviceForms.serviceId;
    serId?this.manageBreadcrum(serId):this.manageBreadcrum();

    
    
   
  }
  
  manageLinks(formCode: string = '', formId: string = '') {

    let serviceURL;
    let serviceLabel = "Service List";

    let designURL;
    let designLabel = "Design form";

    let listOfApplicationsURL;
    let listOfApplicationsLabel = "Applications List";

    if(formCode && formId){
      serviceURL  = "/services/list";
      designURL  = "/forms/"+formId+"/design/"+formCode;
      listOfApplicationsURL = "/forms/applications/"+formId;
    }else{
      serviceURL  ="/services/list";
      designURL = "/forms/list";
      listOfApplicationsURL = "/forms/list";
    }

   
    this.links.push(
      {
        url:serviceURL,
        label: serviceLabel
      },
      {
        url:designURL,
        label: designLabel
      },
      {
        url:listOfApplicationsURL,
        label: listOfApplicationsLabel
      }
    );

  }
  manageBreadcrum(serId: any = '') {
    let customUrl;
    if(serId == ''){
      customUrl = "/forms/list";
    }else{
      customUrl = "/forms/"+serId+"/list";
    }
    console.log(customUrl)
    this.breadcrum.push(
        {
          label: "Forms",
          url: customUrl,
        },
        {
          label: "Design form",
      }
    );
  }



  getFormDetails(id: string) {
    this.isLoading = true;
    this._serviceForms.getFormById(id).subscribe(
      (data: any) => {
        console.log("data of the form",data);
        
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
          this.is_center_required = data.form.is_center_required == 1?true:false;
          this.centers = data.form.centers;
          this.questions = data.elements;
          console.log("the form ",data);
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
    for (let rec in application) {
      if (rec) {
        payload.push({ name: rec, value: application[rec] });
      }
    }
    this._serviceForms
      .addApplication({
        data: payload,
        form_id: this.form_info.id,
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
            this.router.navigate(['/applicationSubmitted',combine]);
            this.spinner.hide();
            this._serviceForms.successMessage("Application added successfully!");
          }else{
           
            this.spinner.hide();
            // this.error = this._translate.instant("Form has not been submitted");
            this._serviceForms.warningMessage("Form has not been submitted","FAIL");
            console.log("Response ERROR:  ",data);
           
          }
        },
        (error: any) => {
          this.error = error.error;
          console.log("the error part",this.error);
          this.spinner.hide();
          
        }
      );
  }


}
