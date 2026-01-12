

import { Component, Input, ViewChild } from '@angular/core';
import { NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';
import { FormGroup } from '@angular/forms';
import { QuestionBase } from '../../application/base/question-base';

@Component({
  selector: 'gregorian-datepicker',
  templateUrl: './gregorian-datepicker.html',

})
export class GregorianDatepicker {
  @Input() question: QuestionBase<string>;
  @Input() form: FormGroup;
  @Input() formValue: any;
  @Input() showDatePicker = true;
  @ViewChild('gregorianDate', { static: false }) gregorianDate;
  public gregorian_date: any = "abc";
  model: NgbDateStruct;


  constructor() {
    
  }

}




