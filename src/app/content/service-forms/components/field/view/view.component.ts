import { Component, OnInit, Input } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { ServiceFormsService } from "../../../services/serviceForms.service";
import { TranslateService } from "@ngx-translate/core";
import { QuestionBase } from "../../application/base/question-base";
import { BreadcrumType } from 'app/shared/breadcrum/breadcrum.component';
import { FormGroup } from '@angular/forms';

@Component({
  selector: "app-view-form",
  templateUrl: "./view.component.html",
  styleUrls: ["./view.component.scss"],

})
export class ViewFormComponent extends BaseFormComponent implements OnInit {
  questions: any;
  organization: any;
  department: any;
  form_info: any;
  formId: string;
  dateType: string = "local";
  breadcrum: BreadcrumType[] = [];
  @Input() question: QuestionBase<string>;
  @Input() cFlag:boolean;
  @Input() form: FormGroup;
  countries: any[] = [];

  constructor(
    private _serviceForms: ServiceFormsService,
    public _translate: TranslateService,
  ) {
    super();
    this.formId = this._serviceForms.formCode;
    this.countries = _serviceForms.countryList;  
  }


  
  onUploadInit(args: any): void {
    // onUploadInit
    console.log("on upload init =>", args);
  }

  onUploadError(args: any): void {
    // onUploadError
    console.log("on error =>", args);
  }
  onRemove(args: any, type: any): void {
    // onUploadError
  }

  onUploadSuccess(args: any, type: string): void {
    // onUploadSuccess
    // debugger;
    // this.formId && this.getFormDetails(this.formId);
  }

  ngOnInit() { 

    let serId = this._serviceForms.serviceId;
    this.manageBreadcrum(serId);

  }

  manageBreadcrum(serId) {
    let customUrl = "/forms/"+serId+"/list";
    console.log(customUrl)
    this.breadcrum.push(
        {
          label: "Forms",
          url: customUrl,
        },
        {
          label: "View form",
      }
    );
  }

  get id() {
    return this.question.id;
  }

  changeDateType(dateType) {
    this.dateType = dateType;
  }


  direction(){

    return this._translate.currentLang == "en"
          ? 'ltr'
          :this. _translate.currentLang == "ps"
          ? 'rtl'
          : 'rtl'

  }
}
