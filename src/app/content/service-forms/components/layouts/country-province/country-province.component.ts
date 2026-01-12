import { ServiceFormsService } from "./../../../services/serviceForms.service";
import { Component, Input, OnInit } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { TranslateService } from "@ngx-translate/core";
import { ApiService } from "app/core";
import { QuestionBase } from "../../application/base/question-base";
import { environment } from "./../../../../../../environments/environment";
@Component({
  selector: "app-country-province",
  templateUrl: "./country-province.component.html",
  styleUrls: ["./country-province.component.scss"],
})
export class CountryProvinceComponent implements OnInit {
  @Input() question: QuestionBase<string>;
  @Input() form: FormGroup;
  @Input() formValue: any;
  countries: any[] = [];
  provinces: any[] = [];
  districts: any[] = [];

  selectedProvince: any;
  defaultCountry: any;
  selectedDistrict: any;
  selectedVillage:any;

  provinceApiLink: any;
  districtApiLink: any;

  dropDownFlag: boolean = true;
  countryProvinceObject: { country: any; province: any; district: any , village:any};

  countryRequired:boolean = false;
  provinceRequired:boolean = false;
  districtRequired:boolean = false;

  touchedFlag: boolean;
  villageRequired: boolean;
  touchedCountryFlag: boolean;
  touchedProvinceFlag: boolean;
  touchedDistrictFlag: boolean;
  touchedVillageFlag: boolean;
  
  constructor(
    public _api: ApiService,
    public _translate: TranslateService,
    private _serviceForms: ServiceFormsService
  ) {}

  ngOnInit(): void {

    this.countries = this._serviceForms.countryList;

    if (this.formValue) {
      this.formValue.forEach((e) => {
        if (e.value !==null) {
          if (e.name == this.question.name) {
            this.defaultCountry   = e.value['country']
            this.selectedProvince = e.value['province'];
            this.selectedDistrict = e.value['district'];
            this.selectedVillage  = '';
          }
        }
      });
    } else {
      this.defaultCountry = "1";
      this.getProvinces();
      this.getDistricts(this.selectedProvince);
    }
    // this.selectedProvince = "";
    // this.selectedDistrict = "";
    this.countryProvinceObject = {
      country: this.defaultCountry,
      province: this.selectedProvince,
      district: this.selectedDistrict,
      village: this.selectedVillage
    };
    // this.assignValueToTheField(this.countryProvinceObject);
    this.checkValidationOfField(this.countryProvinceObject);

    this.touchedCountryFlag = false;
    this.touchedProvinceFlag = false;
    this.touchedDistrictFlag = false;
    this.touchedVillageFlag = false;

    
  }

  getProvinces() {
    this.provinceApiLink =  environment.serverUrl +  "/searchProvinces?query="
    this._serviceForms.getProvinces(this.provinceApiLink).subscribe(
      (data: any) => {
        if (data.length == 0) {
          this.provinces = [];
        } else {
          this.provinces = data;
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  getDistricts(province) {
    this.districtApiLink =
    environment.serverUrl +"/searchDistricts?province=" +
      province;
    this._serviceForms.getDistricts(this.districtApiLink).subscribe(
      (data: any) => {
        if (data.length == 0) {
          this.districts = [];
        } else {
          this.districts = data;
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  changeCountry(val) {
    if(val == undefined){
      return false;
    }
    this.countryProvinceObject.country = val.id;
    this.touchedCountryFlag = false;
    
    if (val.id == "1") {
      this.dropDownFlag = true;
    } else {
      this.dropDownFlag = false;
      this.countryProvinceObject.province = "";
      this.countryProvinceObject.district = "";
    }
    // this.assignValueToTheField(this.countryProvinceObject);
    this.checkValidationOfField(this.countryProvinceObject);
  }

  changeProvince(value) {
   
    this.touchedProvinceFlag = false;
    if(value){
      this.countryProvinceObject.province = value;
    }
 
    this.getDistricts(value);
    // this.assignValueToTheField(this.countryProvinceObject);
    this.checkValidationOfField(this.countryProvinceObject);
  }

  changeDistrict(value) {
    this.touchedDistrictFlag = false;
    this.countryProvinceObject.district = value;
    // this.assignValueToTheField(this.countryProvinceObject);
    this.checkValidationOfField(this.countryProvinceObject);
  }

  changeVillage(value) {
    this.touchedVillageFlag = false;
    this.countryProvinceObject.village = value;
    // this.assignValueToTheField(this.countryProvinceObject);
    this.checkValidationOfField(this.countryProvinceObject);
  }

  // assignValueToTheField(countryProvinceObject: { country: any; province: any; district: any; }) {
  //   this.form.get(this.question.name).setValue(countryProvinceObject);
  // }

  checkValidationOfField(countryProvinceObject: { country: any; province: any; district: any; village:any}) {
    // let touchedFlag = this.form.get(this.question.name).touched;
    // console.log("the flag is here",touchedFlag);
    
    if(!countryProvinceObject.country){
        this.countryRequired = true;
    }else{
      this.countryRequired = false;
    }
    if(!countryProvinceObject.province){
      this.provinceRequired = true;
   }else{
    this.provinceRequired = false;
   }
   if(!countryProvinceObject.district){
    this.districtRequired = true;
 }else{
  this.districtRequired = false;
 }


 

 if(!this.countryRequired && !this.provinceRequired && !this.districtRequired){
  this.form.get(this.question.name).setValue(countryProvinceObject);
 }else{
  this.form.get(this.question.name).setValue("");
 }

}

get isRequired(){
  let reqFlag;
   let req = this.question.validations.filter((v) => {
     if(v.name == 'required'){
        reqFlag = true;
     }
   });
   return reqFlag;
}
}
