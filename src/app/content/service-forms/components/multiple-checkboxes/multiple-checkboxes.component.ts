import { Component, Input, OnInit } from "@angular/core";
import { FormControl, FormGroup } from "@angular/forms";
import { TranslateService } from "@ngx-translate/core";
import { ApiService } from "app/core";
import { isThisISOWeek } from "date-fns";
import { ServiceFormsService } from "../../services/serviceForms.service";
import { QuestionBase } from "../application/base/question-base";

@Component({
  selector: "app-multiple-checkboxes",
  templateUrl: "./multiple-checkboxes.component.html",
  styleUrls: ["./multiple-checkboxes.component.scss"],
})
export class MultipleCheckboxesComponent implements OnInit {
  @Input() question: QuestionBase<string>;
  @Input() form: FormGroup;
  @Input() formValue: any;
  options:any=[];
  checkBoxObj:  any[] =[];
  public isChecked=true;
  public optionForm:FormGroup;
  constructor(
    public _api: ApiService,
    public _translate: TranslateService,
    private _serviceForms: ServiceFormsService
  ) {}

  ngOnInit(): void {
    this.options = this.question.options;
    /*
    this.options.forEach((op) => {
        op.value = "";
    });

    */
   let controls = {};
   
   //editing the application
   if (this.formValue) {
      this.formValue.forEach(element => {
        if (element.name == this.question.name) {
          for (let o of this.options) {
            let isChecked = false;
            if (element.value[o.value] == true) {
              isChecked = true;
            }
            controls[o.value] = new FormControl(isChecked);
          }
        }
      });
    } else {
      for (let o of this.options) {
        controls[o.value] = new FormControl('');
      }
    }
  this.optionForm= new FormGroup(controls);
   
  }
  
  checkboxUpdated() {
    this.form.get(this.question.name).setValue(this.optionForm.value);
  }
}
