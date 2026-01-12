import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { NgbCalendar, NgbCalendarPersian, NgbDatepickerI18n, NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';
import { FormGroup } from '@angular/forms';
import * as moment from 'jalali-moment';
import { DariCalender } from 'app/shared/DariCalender';
import { ApiService } from "app/core";
import { QuestionBase } from '../../application/base/question-base';
import { TranslateService } from '@ngx-translate/core';
import { count } from 'rxjs/operators';
@Component({
selector: 'local-datepicker',
  templateUrl: './local-datepicker.html',
  styleUrls: ["./local-date.scss"],
  providers: [
    { provide: NgbCalendar, useClass: NgbCalendarPersian },
    { provide: NgbDatepickerI18n, useClass: DariCalender }
  ]
})
export class LocalDatepicker implements OnInit {
  @Input() question: QuestionBase<string>;
  @Input() form: FormGroup;
  @Input() formValue: any;
  @Input() showDatePicker = true;
    //l for local and g for gregorian date
  @Input() dateType:string='l';
  @ViewChild('startDate', { static: false }) startDate;
  public months=['01','02','03','04','05','06','07','08','09','10','11','12'];
  public years=[];
  public days=[];
  public start_date: any = "";
  model: NgbDateStruct;
  public selectedDay="";
  public selectedMonth="";
  public selectedYear="";
  public selectedDate = "";

  constructor(public _api: ApiService,public _translate: TranslateService) {
    
  }
  ngOnInit(): void {
    let today = moment().locale('en');
    if(this.dateType=='l'){
      today = moment().locale('fa');
    }
    if(this.formValue){
      console.log("data inside the local date picker",this.formValue)
      this.formValue.forEach((e)=>{
        if(e.name==this.question.name){
          let dateValue = e.value.split('-',3);
          this.selectedYear = dateValue[0]
          this.selectedMonth = dateValue[1]
          this.selectedDay = dateValue[2]
        }
      });
    }
      this.setDays();
      this.setYears();
    
   }
  getPadding(lan){
    if(lan == 'en'){
      return true;
    }else{
      return false;
    }
   } 

   setYears(){
      let today       = moment().locale('fa');
      console.log('DATE',this.dateType);
      if(this.dateType=='g'){
        today       = moment().locale('en');
      }
 
      let totalYears  = 100;
      this.years=[];
      while(totalYears!=0){
        this.years.push(today.format('YYYY'));
        totalYears= totalYears-1;
        today.subtract(1,'year');
      }
      return this.years;
   }

   setDays(){
    
     this.days=[];
     let today       = moment().locale('en');
     if(this.dateType=='l'){
        today       = moment().locale('fa');
        console.log('LCOAL',today);
     }
     today             = today.startOf('month');
  
     if(this.selectedYear=="" && this.selectedMonth ==""){

        let currentMonth  = today.format('MM');
        while( today.format('MM') == currentMonth ){
          this.days.push(today.format('DD'));
          today.add(1,'day');
        }
        this.unselectDay();
        this.setSelectedDay();
        return this.days;
     }
     
     if(this.selectedYear!="" && this.selectedMonth !=""){
      today=today.set('year',parseFloat(this.selectedYear));
      today=today.set('month',parseFloat(this.selectedMonth)-1);
      today=today.set('date',1);
      let currentMonth  = today.format('MM');
      while( today.format('MM') == currentMonth ){
        this.days.push(today.format('DD'));
        today.add(1,'day');
      }
      this.unselectDay();
      this.setSelectedDay();
      return this.days;
    }
    if( this.selectedMonth !=""){
      today.year(parseFloat(this.selectedYear));
      today.month(parseFloat(this.selectedMonth));
      today             = today.startOf('month');
      let currentMonth  = today.format('MM');
      while( today.format('MM') == currentMonth ){
        this.days.push(today.format('DD'));
        today.add(1,'day');
      }
      this.unselectDay();
      this.setSelectedDay();
      return this.days;
     }
   }

   unselectDay(){
    if( this.days.findIndex((d)=> this.selectedDay==d) ==-1 ){
        this.selectedDay="";
        this.selectedDate="";
    }
   
   }

   setSelectedDay(){
     console.log(this.selectedDay,this.selectedMonth, this.selectedYear);
     if(this.selectedDay!="" && this.selectedMonth!="" && this.selectedYear!=""){
        let date = this.selectedYear+"/"+this.selectedMonth+"/"+this.selectedDay;
        let today = moment(date,'jYYYY/jMM/jDD').locale('en');
        if(this.dateType=='l'){
          today = moment(date,'jYYYY/jMM/jDD').locale('fa');
        }
        
        this.selectedDate = today.format('jYYYY-jMM-jDD');
        this.form.get(this.question.name).setValue(this.selectedDate);
     }
   }

}