import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { ServiceFormsService } from 'app/content/service-forms/services/serviceForms.service';
import { ApiService, BaseFormComponent } from 'app/core';
import { QuestionBase } from '../../application/base/question-base';

@Component({
  selector: 'app-center-appointment',
  templateUrl: './center-appointment.component.html',
  styleUrls: ['./center-appointment.component.scss']
})
export class CenterAppointmentComponent extends BaseFormComponent implements OnInit {

  @Input() question: QuestionBase<string>;
  @Input() form: FormGroup;

  // @Input() centers: any[];   when passed from another component
  centers:any[];
  appointments: any[] = [];
  centerAppointmentObject: any = {};
  is_center_required: any;
  appointmentErrorMessage: any;
  selectedAppointmentButton: any;
  selectedAppTimeButton: number;
  slots: any[];
  countries:string[]=[];
  selectedCountry:string="";
  selectedCity:string="";
  cities:string[]=[];
  constructor(
    public _api: ApiService,
    public _translate: TranslateService,
    private _serviceForms: ServiceFormsService
  ) {
    super();
  }

  ngOnInit(): void {
    this.getCenters();
  }
  getCenters() {
    this._serviceForms.getAllCenters().subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this.centers = [];

          this._serviceForms.warningMessage(
            "No center Available!",
            "Not found!"
          );
        } else {
          
            this.centers = data;
            this.setCountries(data);
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  changeCenter(center) {
    this.centerAppointmentObject['center_id'] = center.id;
    this.centerAppointmentObject['center_name'] = this._translate.currentLang == 'en'?center.english_name:this._translate.currentLang == 'ps'?center.pashto_name:center.dari_name;
    this.getAppointments(center.id);
    console.log('CENTER APPOINTMENT',this.centerAppointmentObject);
    this.assignValueToField(this.centerAppointmentObject);
  }
  getAppointments(center_id: any) {

    this._serviceForms.getAvailiableAppointments(center_id).subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.hasOwnProperty('length') && data.length == 0) {
          this.appointments = [];
         // 
        } else {

          let flag = typeof data === 'object' && data !== null;
          if(flag){

              this.appointmentErrorMessage = data.message;
          }
            this.appointments = data;
        }
      },
      (err: any) => {
        console.log(err);
        this._serviceForms.warningMessage("لطفا یک مرکز دیگر را انتخاب نموده دوباره این مرکز را انتخاب کنید!");
      }
    ); 
  }

  changeAppointment(value) {

    this.selectedAppointmentButton = value.month;
    this.slots = value.times;
    let app_date_value = value.times[0].appointment_date;
    this.centerAppointmentObject['appointment_date'] = {'label':value.month,'value':app_date_value};
    this.assignValueToField(this.centerAppointmentObject);
  }


  changeAppointmentTime(value){
    this.selectedAppTimeButton = value.label;
    this.centerAppointmentObject['appointment_time'] = value.label;
    this.assignValueToField(this.centerAppointmentObject);
  }


  assignValueToField(centerAppointmentObject: any) {
      this.form.get(this.question.name).setValue(centerAppointmentObject);
  }

  setCountries(centers){
      for( let c of centers){
 
          if( this.countries.indexOf(c.country_name) == -1){
              this.countries.push(c.country_name);
              console.log('ADDING');
          }
      }
  }

  selectCountry(country:string){
    this.selectedCountry = country;
    this.selectedCity="";
    this.cities=[];
    for(let c of this.centers.filter((c)=>c.country_name==this.selectedCountry)){
      if(this.cities.indexOf(c.city) == -1){
          this.cities.push(c.city);
      }
    }
  }
  selectCity(city:string){
    this.selectedCity = city;
  }

  filterCenters(){
    let centers = this.centers;
    if(this.selectedCity ==""){
      return centers;
    }
    if(!centers){
      return [];
    }
    return centers.filter((c)=>{
      if(c.country_name == this.selectedCountry && c.city == this.selectedCity){
        return true;
      }
      return false;
    });
  }

  





}
