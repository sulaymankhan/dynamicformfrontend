import { Injectable } from "@angular/core";
import { ApiService } from "app/core";
import { Observable, Subject } from "rxjs";
import { ToastrService } from "ngx-toastr";
import { TranslateService } from "@ngx-translate/core";
import { environment } from "environments/environment";
import { QuestionBase } from "../components/application/base/question-base";
import { FormControl, FormGroup, Validators } from "@angular/forms";
import { camelCase } from "@swimlane/ngx-datatable";

const routes = {
  all: () => `/admin/forms`,
  findByService: (id: string) => `/admin/forms?service_id=${id}`,
  findOne: (id: string) => `/admin/forms/${id}`,
  findFormById: (id: string) => `/getElementsByFormId/${id}`,
  createField: () => "/admin/fields",
  createForm: () => "/admin/forms",
  addValidation: () => "/admin/validations",
  updateField: (id: string) => `/admin/fields/${id}`,
  updateForm: (id: string) => `/admin/forms/${id}`,
  deleteField: (id: string) => `/admin/fields/${id}`,
  deleteValidation: (id: string) => `/admin/validations/${id}`,
  deleteForm: (id: string) => `/admin/forms/${id}`,
  addApplication: () => `/applications`,
  addAppointment: () => `/admin/appointments/setAppointments`,
  updateApplication: (id:string) => `/applications/${id}`,
  getApplicationsByFormID: (id: string) =>
    `/users/getApplicationsByFormId/${id}`,
  getApplicationByFormID: (id: string) => `/users/getApplicationById/${id}`,
  getApplicationHtmlPage: (reference_no: string) => `/print/${reference_no}`,
  processesByFormId: (id: string, lang:string) => `/processes/getActions/${id}?lang=${lang}`,
  getServiceProcesses: (sId: string) => `/serviceProcesses/${sId}`,
  updateApplicationProcess: (id: string, to:string) => `/applications/updateStatus/${id}/${to}`,
  attachProcessUploads: (appId: string) => `/attachProcessUploads/${appId}`,
  trackApplication: (id: string, lang:string) => `/applications/track/${id}?lang=${lang}`,
  trackApplicationWithoutToken: (id: string, lang:string) => `/applications/public/trackByReferenceNo/${id}?lang=${lang}`,
  createProcess: () => "/admin/processes",
  updateProcess: (id: string) => `/admin/processes/${id}`,
  deleteProcess: (id: string) => `/admin/processes/${id}`,
  searchByQuery: (query: string) => `/admin/forms?searchQuery=${query}`,
  searchByQueryApp: (query: string, id: any) =>
    `/users/getApplicationsByFormId/${id}?query=${query}`,

  roles: () => `/super-admin/roles`,
  changeStatus: () => `/users/updateProcess`,
  getProvinces: (link) => `${link}`,
  getDistricts: (link) => `${link}`,
  allCenters: () => `/centers`,
  availableAppointments: (id) => `/admin/centers/getAvailableAppointments/${id}`,
 
};

export interface FormCommonInfo {
  organization_id?: string;
  department_id?: string;
  service_id?: string;
  form_id?: string;
  form_code?: string;
}

@Injectable({
  providedIn: "root",
})
export class ServiceFormsService  {
 
  positionClass: string;
  _serId: string;
  _formId: string;
  _formCode: string;
  _fieldCode: string;
  _depId: string;
  _orgId: string;
  private emitFormCRUD = new Subject<any>();
  changeFormCrudEmitted$ = this.emitFormCRUD.asObservable();
  countries: { id: string; label_en: string,label_ps: string,label_fa: string,value:string}[];
  cFlag: boolean;
  captchaToken: string;
  apiProvinces: any[];
  public _formSharedInfo:FormCommonInfo;
  
  emitFormCrudChange(change: any) {
    this.emitFormCRUD.next(change);
  }

  constructor(
    private _api: ApiService,
    private _toastr: ToastrService,
    private _translate: TranslateService
    
  ) {
    this.positionClass =
      this._translate.currentLang == "en"
        ? "toast-top-right"
        : "toast-top-left";
  }



  setToken(token: string) {
    this.captchaToken = token;
  }

  get recaptchaToken(){
    return this.captchaToken;
  }


  getAll(): Observable<any[]> {
    return this._api.get<any>(routes.all());
  }
  getById(id: string): Observable<any[]> {
    return this._api.get<any>(routes.findOne(id));
  }
  getFormById(id: string): Observable<any[]> {
    return this._api.getWithoutToken<any>(routes.findFormById(id));
  }
  getByService(id: string): Observable<any[]> {
    return this._api.get<any>(routes.findByService(id));
  }
  addForm(service: any): Observable<any> {
    return this._api.postWithToken<any>(routes.createForm(), service);
  }
  updateForm(service: any): Observable<any> {
    return this._api.putWithToken<any>(routes.updateForm(service.id), service);
  }
  deleteForm(id: string): Observable<any> {
    return this._api.deleteById<any>(routes.deleteForm(id));
  }
  addField(service: any): Observable<any> {
    return this._api.postWithToken<any>(routes.createField(), service);
  }
  addValidation(validation: any): Observable<any> {
    return this._api.postWithToken<any>(routes.addValidation(), validation);
  }
  updateField(service: any): Observable<any> {
    return this._api.putWithToken<any>(routes.updateField(service.id), service);
  }
  deleteField(id: string): Observable<any> {
    return this._api.deleteById<any>(routes.deleteField(id));
  }
  deleteValidation(id: string): Observable<any> {
    return this._api.deleteById<any>(routes.deleteValidation(id));
  }
  addApplication(appointment: any): Observable<any> {
    return this._api.post<any>(routes.addApplication(), appointment);
  }
  addAppointment(application: any): Observable<any> {
    return this._api.post<any>(routes.addAppointment(), application);
  }

  updateApplication(application: any,appId:string): Observable<any> {
    return this._api.putWithToken<any>(routes.updateApplication(appId), application);
  }
  getProcessesByFormId(id: string ,lang:string): Observable<any[]> {
    return this._api.get<any>(routes.processesByFormId(id,lang));
  }
  getServiceProcesses(id: string): Observable<any[]> {
    return this._api.get<any>(routes.getServiceProcesses(id));
  }

  attachProcessUploads(id: string,uploadedFile:any): Observable<any[]> {
    return this._api.postWithToken<any>(routes.attachProcessUploads(id),uploadedFile);
  }

  updateApplicationProcess(id: string ,to:string): Observable<any[]> {
    return this._api.postWithToken<any>(routes.updateApplicationProcess(id,to),{});
  }
  trackApplication(id: string, lang:string): Observable<any[]> {
    return this._api.get<any>(routes.trackApplication(id,lang),{});
  }
  trackApplicationWithoutToken(id: string, lang:string): Observable<any[]> {
    return this._api.getWithoutToken<any>(routes.trackApplicationWithoutToken(id,lang),{});
  }


  addProcess(service: any): Observable<any> {
    return this._api.postWithToken<any>(routes.createProcess(), service);
  }
  updateProcess(process: any): Observable<any> {
    return this._api.putWithToken<any>(
      routes.updateProcess(process.id),
      process
    );
  }
  deleteProcess(id: string): Observable<any> {
    return this._api.deleteById<any>(routes.deleteProcess(id));
  }
  getRoles(): Observable<any[]> {
    return this._api.get<any>(routes.roles());
  }
  getApplicationsByFormId(id: any): Observable<any> {
    return this._api.get<any>(routes.getApplicationsByFormID(id));
  }
  getApplicationByFormId(id: any): Observable<any> {
    return this._api.get<any>(routes.getApplicationByFormID(id));
  }
  getApplicationHtmlPage(reference_no: any): Observable<any> {
    return this._api.get<any>(routes.getApplicationHtmlPage(reference_no));
  }

  searchByQuery(query: string) {
    return this._api.get(routes.searchByQuery(query));
  }

  searchByQueryApp(query: string, id: any) {
    return this._api.get(routes.searchByQueryApp(query, id));
  }

  changeStatus(p:any){
    return this._api.putWithToken<any>(routes.changeStatus(),p);
  }

  getAllCenters(): Observable<any[]> {
    return this._api.getWithoutToken<any>(routes.allCenters());
  }

  getAvailiableAppointments(id): Observable<any[]> {
    
    return this._api.getWithoutToken<any>(routes.availableAppointments(id));
  }

  // verifyRecaptcha(url:any,data:any) {
  //   // return this.http.post(this.configUrl);
  //   return this._api.postCaptcha<any>(url, data);
  // }


  toFormGroup(questions: any[]) {
    const group: any = {};
    questions.forEach((question) => {

      console.log("question",question);
      

      let required: boolean = false;
      let min: boolean = false;
      let max: boolean = false;
      let type: string = null;
      let minVal;
      let maxVal;

      const validationReq = question.validations.find((valid) => {
        return valid.name == "required";
      });

      const validationMin = question.validations.find((valid) => {
        if (valid.name == "min") {
          minVal = valid.value;
          return true;
        }
      });

      const validationMax = question.validations.find((valid) => {
        if (valid.name == "max") {
          maxVal = valid.value;
          return true;
        }
      });

      if (validationReq) {
        required = validationReq.name == "required" ? true : false; 
      }
      if (validationMax) {
        max = validationMax.name == "max" ? true : false;
      }
      if (validationMin) {
        min = validationMin.name == "min" ? true : false;
      }

      if (required && min && max) {
        group[question.name] = new FormControl(type, [
          Validators.required,
          Validators.minLength(minVal),
          Validators.maxLength(maxVal),
        ]);
      } else if (required && min) {
        group[question.name] = new FormControl(type, [
          Validators.required,
          Validators.minLength(minVal),
        ]);
      } else if (required && max) {
        group[question.name] = new FormControl(type, [
          Validators.required,
          Validators.maxLength(maxVal),
        ]);
      } else if (min && max) {
        group[question.name] = new FormControl(type, [
          Validators.maxLength(maxVal),
          Validators.minLength(minVal),
        ]);
      } else if (required) {
        group[question.name] = new FormControl(type, Validators.required);
      } else if (min) {
        group[question.name] = new FormControl(
          type,
          Validators.minLength(minVal)
        );
      } else if (max) {
        group[question.name] = new FormControl(
          type,
          Validators.maxLength(maxVal)
        );
      } else {
        group[question.name] = new FormControl(type);
      }
    });
    return new FormGroup(group);
  }

  successMessage(message: string, type: string = "Added!") {
    this._toastr.success(
      this._translate.instant(message),
      this._translate.instant(type),
      {
        closeButton: true,
        positionClass: this.positionClass,
      }
    );
  }
  warningMessage(message: string, type: string = "Added!") {
    this._toastr.warning(
      this._translate.instant(message),
      this._translate.instant(type),
      {
        closeButton: true,
        positionClass: this.positionClass,
      }
    );
  }


  setApiProvinces(provinces){
      this.apiProvinces = provinces;
  }

  get getApiProvinces(){
    return this.apiProvinces;
  }



  setServiceId(id: string) {
    this._serId = id;
  }
  get serviceId() {
    return this._serId;
  }

  setFormId(id: string) {
    this._formId = id;
  }
  get formId() {
    return this._formId;
  }

  setProcessId(id: string) {
    this._serId = id;
  }

  setFormCode(code: string) {
    this._formCode = code;
  }
  get formCode() {
    return this._formCode;
  }
  setFieldId(id: string) {
    this._fieldCode = id;
  }
  get fieldId() {
    return this._fieldCode;
  }

  setDepId(depId) {
    this._depId = depId;
  }
  get depId() {
    return this._depId;
  }

  get getFormAllIds() {
    return this._formSharedInfo;
  }

  get orgId() {
    return this._orgId;
  }




  getProvinces(link:any): Observable<any> {
    return this._api.getProvinces<any>(routes.getProvinces(link));
  }

  getDistricts(link:any): Observable<any> {
    return this._api.getDistricts<any>(routes.getDistricts(link));
  }

  setCountryFlag(f){
    this.cFlag = f;
  }
  get countryFlag(){
    return this.cFlag;
  }

  get countryList() {
    return this.countries = [
      {
        id: "1",
        label_en: "Afghanistan",
        label_ps: "افغانستان",
        label_fa: "افغانستان",
        value:"Afghanistan"
      },
      
      {
        id: "3",
        label_ps: "البانیا",
        label_fa: "البانیا",
        label_en: "Albania",
        value: "Albania",
        
      },
      
      {
        id: "3",
        label_ps: "الجزایر",
        label_fa: "الجزایر",
        label_en: "Algeria",
        value: "Algeria",
        
      },
      
      {
        id: "4",
        label_en: "Samoa",
        label_ps: "ساموا",
        label_fa: "ساموا",
        value:"Samoa"
      },
      {
        id: "5",
        label_en: "Andorra",
        label_ps: "أندورا	",
        label_fa: "أندورا	",
        value:"Andorra"
      },
      {
        id: "6",
        label_ps: "انگولا",
        label_fa: "انگولا",
        label_en: "Angola",
        value: "Angola"
      
      },
      {
        id: "7",
        label_ps: "انگویلا",
        label_fa: "انگویلا",
        label_en: "Anguilla",
        value: "Anguilla"
      },
      {
        id: "8",
        label_ps: "انترکتیکا",
        label_fa: "انترکتیکا",
        label_en: "Antarctica",
        value:"Antarctica"
      },
      {
        id: "9",
        label_ps: "باربودا",
        label_fa: "باربودا",
        label_en: "	Antigua and Barbuda",
        value:"Barbuda"
      },
      {
        id: "10",
        label_ps: "ارجنتاین",
        label_fa: "ارجنتاین",
        label_en: "Argentina",
        value:"Argentina"
      },
      {
        id: "11",
        label_ps: "ارمینیا",
        label_fa: "ارمینیا",
        label_en: "Armenia",
        value:"Armenia"
      },
      {
        id: "12",
        label_ps: "اروبا",
        label_fa: "اروبا",
        label_en: "Aroba",
        value:"Aroba"
      },
      {
        id: "13",
        label_ps: "استرلیا",
        label_fa: "استرلیا",
        label_en: "Australia",
        value:"Australia"
      },
      {
        id: "14",
        label_ps: "اتریش",
        label_fa: "اتریش",
        label_en: "Austria",
        value:"Austria"
      },
      {
        id: "15",
        label_fa: "اذربایجان",
        label_ps: "اذربایجان",
        label_en: "Azerbaijan",
        value:"Azerbaijan"
      },
      {
        id: "16",
        label_ps: "بهاماس",
        label_fa: "بهاماس",
        label_en: "Bahamas",
        value:"Bahamas"
      },
      {
        id: "17",
        label_ps: "بحرین",
         label_fa: "بحرین",
          label_en: "Bahrain",
          value:"Bahrain"
      },
      {
        id: "18",
        label_ps: "بنگله دېش",
         label_fa: "بنگله دېش",
         label_en: "Bangladesh",
         value:"Bangladesh"
      },
      {
        id: "19",
        label_ps: "باربادوس",
        label_fa: "باربادوس",
        label_en: "Barbados",
        value:"Barbados"
      },
      {
        id: "20",
        label_ps: "بیلاروس",
        label_fa: "بیلاروس",
        label_en: "Belarus",
        value:"Belarus"
      },
      {
        id: "21",
        label_ps: "بلجیم",
        label_fa: "بلجیم",
        label_en: "Belgium",
        value:"Belgium"
      },
      {
        id: "22",
        label_ps: "بیلیزی",
        label_fa: "بیلیزی",
        label_en: "Belize",
        value:"Belize"
      },
      {
        id: "23",
        label_ps: "بنین",
        label_fa: "بنین",
        label_en: "Benin",
        value:"Benin"
      },
      {
        id: "24",
        label_ps: "برمودا",
        label_fa: "برمودا",
        label_en: "Bermuda",
        value:"Bermuda"
      },
      {
        id: "25",
        label_ps: "بوتان",
        label_fa: "بوتان",
        label_en: "Bhutan",
        value:"Bhutan"
      },
      {
        id: "26",
        label_ps: "بولیویا",
        label_fa: "بولیویا",
        label_en: "Bolivia",
        value:"Bolivia"
      },
      {
        id: "27",
        label_ps: "بونایر",
        label_fa: "بونایر",
        label_en: "Bonier",
        value:"Bonier"
      },
      {
        id: "28",
        label_ps: "بوسنیا",
        label_fa: "بوسنیا",
        label_en: "Bosnia",
        value:"Bosnia"
      },
      {
        id: "29",
        label_ps: "بوتسوانا",
        label_fa: "بوتسوانا",
        label_en: "Botswana",
        value:"Botswana"
      },
      {
        id: "30",
        label_ps: "جزیره بوویت",
        label_fa: "جزیره بوویت",
        label_en: "Mauritius",
        value:"Mauritius"
      },
      {
        id: "31",
        label_ps: "برازیل",
        label_fa: "برازیل",
        label_en: "Brazil",
        value:"Brazil"
      },
      {
        id: "32",
        label_ps: "برونایی دی",
        label_fa: "برونایی دی",
        label_en: "Brunei",
        value:"Brunei"
      },
      {
        id: "33",
        label_ps: "بلغاریا",
        label_fa: "بلغاریا",
        label_en: "Bulgaria",
        value:"Bulgaria"
      },
      {
        id: "34",
        label_ps: "بورکینا فاسو",
        label_fa: "بورکینا فاسو",
        label_en: "Burkina Faso",
        value:"Burkina Faso"
      },
      {
        id: "35",
        label_ps: "بروندی",
        label_fa: "بروندی",
        label_en: "Burundi",
        value:"Burundi"
      },
      {
        id: "36",
        label_ps: "کمبودیا",
        label_fa: "کمبودیا",
        label_en: "	Cambodia",
        value:"	Cambodia"
      },
      {
        id: "37",
        label_ps: "کامرون",
        label_fa: "کامرون",
        label_en: "Cameroon",
        value:"Cameroon"
      },
      {
        id: "38",
        label_ps: "کانادا",
        label_fa: "کانادا",
        label_en: "Canada",
        value:"Canada"
      },
      {
        id: "39",
        label_ps: "کیپ وردي",
        label_fa: "کیپ وردي",
        label_en: "Cape Verde",
        value:"Cape Verde"
      },
      {
        id: "40",
        label_ps: "جزایر کیمن",
        label_fa: "جزایر کیمن",
        label_en: "Cayman Islands",
        value:"Cayman Islands"
      },
      {
        id: "41",
        label_ps: "افریقا مرکزی",
        label_fa: "افریقا مرکزی",
        label_en: "Central African Republic",
        value:"Central African Republic"
      },
      {
        id: "42",
        label_ps: "چاد",
        label_fa: "چاد",
        label_en: "Chad",
        value:"Chad"
      },
      {
        id: "43",
        label_ps: "چیلی",
        label_fa: "چیلی",
        label_en: "Chile",
        value:"	Chile"
      },
      {
        id: "44",
        label_ps: "چین",
        label_fa: "چین",
        label_en: "China",
        value:"China"
      },
      {
        id: "45",
        label_ps: "جزیرۀ کریسمس",
        label_fa: "جزیرۀ کریسمس",
        label_en: "Christmas Island",
        value:"Christmas Island"
      },
      {
        id: "46",
        label_ps: "جزایر کوکوس",
        label_fa: "جزایر کوکوس",
        label_en: "Cocos Islands",
        value:"Cocos Islands"
      },
      {
        id: "47",
        label_ps: "کولمبیا",
        label_fa: "کولمبیا",
        label_en: "Colombia",
        value:"Colombia"
      },
      {
        id: "48",
        label_ps: "کوموروس",
        label_fa: "کوموروس",
        label_en: "Comoros",
        value:"Comoros"
      },
      {
        id: "49",
        label_ps: "کانگو",
        label_fa: "کانگو",
        label_en: "D.R Congo",
        value:"D.R Congo"
      },
      {
        id: "50",
        label_ps: "ج کانگو",
        label_fa: "ج کانگو",
        label_en: "R Congo",
        value:"R Congo"
      },
      {
        id: "51",
        label_ps: "جزایر کوکوس",
        label_fa: "جزایر کوکوس",
        label_en: "Cocos Islands",
        value:"Cocos Islands"
      },
      {
        id: "52",
        label_ps: "کاستاریکا",
        label_fa: "کاستاریکا",
        label_en: "Costa Rica",
        value:"Costa Rica"
      },
      {
        id: "53",
        label_ps: "ساحل عاج",
        label_fa: "ساحل عاج",
        label_en: "Ivory Coast",
        value:"Ivory Coast"
      },
      {
        id: "54",
        label_ps: "کروشیا",
        label_fa: "کروشیا",
        label_en: "Croatia",
        value:"Croatia"
      },
      {
        id: "55",
        label_ps: "کیوبا",
        label_fa: "کیوبا",
        label_en: "Cuba",
        value:"Cuba"
      },
      {
        id: "56",
        label_ps: "کوراکاو",
        label_fa: "کوراکاو",
        label_en: "Coracao",
        value:"Coracao"
      },
      {
        id: "57",
        label_ps: "قبرس",
        label_fa: "قبرس",
        label_en: "Cyprus",
        value:"Cyprus"
      },
      {
        id: "58",
        label_ps: "جمهوریت چک",
        label_fa: "جمهوریت چک",
        label_en: "Czechia",
        value:"Czechia"
      },
      {
        id: "59",
        label_ps: "دنمارک",
        label_fa: "دنمارک",
        label_en: "Denmark",
        value:"Denmark"
      },
      {
        id: "60",
        label_ps: "جیبوتي",
        label_fa: "جیبوتي",
        label_en: "Djibouti",
        value:"Djibouti"
      },
      {
        id: "61",
        label_ps: "دومینیکا",
        label_fa: "دومینیکا",
        label_en: "Dominica",
        value:"Dominica"
      },
      {
        id: "62",
        label_ps: "ج دومینکا",
        label_fa: "ج دومینکا",
        label_en: "Dominican Republic",
        value:"Dominican Republic"
      },
      {
        id: "63",
        label_ps: "ایکوادور",
        label_fa: "ایکوادور",
        label_en: "Ecuador",
        value:"Ecuador"
        
      },
      {
        id: "64",
        label_ps: "مصر",
        label_fa: "مصر",
        label_en: "Egypt",
        value:"Egypt"
      },
      {
        id: "65",
        label_ps: "السلوادور",
        label_fa: "السلوادور",
        label_en: "El Salvador",
        value:"El Salvador"
      },
      {
        id: "66",
        label_ps: "گیننه استوایی",
        label_fa: "گیننه استوایی",
        label_en: "Equatorial Guinea",
        value:"Equatorial Guinea"
      },
      {
        id: "67",
        label_ps: "ایریتریا",
        label_fa: "ایریتریا",
        label_en: "Eritrea",
        value:"Eritrea"
      },
      {
        id: "68",
        label_ps: "استونیا",
        label_fa: "استونیا",
        label_en: "Estonia",
        value:"Estonia"
      },
      {
        id: "69",
        label_ps: "ایتوپیا",
        label_fa: "ایتوپیا",
        label_en: "Ethiopia",
        value:"Ethiopia"
      },
      {
        id: "70",
        label_ps: "جزایر فالکلند",
        label_fa: "جزایر فالکلند",
        label_en: "Falkland Islands",
        value:"Falkland Islands"
      },
      {
        id: "71",
        label_ps: "جزایر فارو",
        label_fa: "جزایر فارو",
        label_en: "Faroe Islands",
        value:"Faroe Islands"
      },
      {
        id: "72",
        label_ps: "فیجي",
        label_fa: "فیجي",
        label_en: "Fiji",
        value:"Fiji"
      },
      {
        id: "73",
        label_ps: "فنلند",
        label_fa: "فنلند",
        label_en: "Finland",
        value:"Finland"
      },
      {
        id: "74",
        label_ps: "فرانسه",
        label_fa: "فرانسه",
        label_en: "France",
        value:"France"
      },
      {
        id: "75",
        label_ps: "گابون",
        label_fa: "گابون",
        label_en: "Gabon",
        value:"Gabon"
      },
      {
        id: "76",
        label_ps: "گامبیا",
        label_fa: "گامبیا",
        label_en: "Gambia",
        value:"Gambia"
      },
      {
        id: "77",
        label_ps: "گرجستان",
        label_fa: "گرجستان",
        label_en: "Georgia",
        value:"Georgia"
      },
      {
        id: "78",
        label_ps: "جرمنی",
        label_fa: "جرمنی",
        label_en: "Germany",
        value:"Germany"
      },
      {
        id: "79",
        label_ps: "گانا",
        label_fa: "گانا",
        label_en: "Ghana",
        value:"Ghana"
      },
      {
        id: "80",
        label_ps: "جیبرالتور",
        label_fa: "جیبرالتور",
        label_en: "Jebetour",
        value:"Jebetour"
      },
      {
        id: "81",
        label_ps: "یونان",
        label_fa: "یونان",
        label_en: "Greece",
        value:"Greece"
      },
      {
        id: "82",
        label_ps: "گرینلند",
        label_fa: "گرینلند",
        label_en: "Greenland",
        value:"Greenland"
      },
      {
        id: "83",
        label_ps: "گرنادا",
        label_fa: "گرنادا",
        label_en: "Grenada",
        value:"Grenada"
      },
      {
        id: "84",
        label_ps: "گوادیلوپ",
        label_fa: "گوادیلوپ",
        label_en: "Guadeloupe",
        value:"Guadeloupe"
      },
      {
        id: "85",
        label_ps: "گوام",
        label_fa: "گوام",
        label_en: "Guam",
        value:"Guam"
      },
      {
        id: "86",
        label_ps: "گواتیمالا",
        label_fa: "گواتیمالا",
        label_en: "Guatemala",
        value:"Guatemala"
      },
      {
        id: "87",
        label_ps: "گیورنسی",
        label_fa: "گیورنسی",
        label_en: "Georency",
        value:"Georency"
      },
      {
        id: "88",
        label_ps: "گینه",
        label_fa: "گینه",
        label_en: "Guinea",
        value:"Guinea"
      },
      {
        id: "89",
        label_ps: "گینه-بیساو",
        label_fa: "گینه-بیساو",
        label_en: "Guinea-Bissau",
        value:"Guinea-Bissau"
      },
      {
        id: "90",
        label_ps: "گیانا",
        label_fa: "گیانا",
        label_en: "Guyana",
        value:"Guyana"
      },
      {
        id: "91",
        label_ps: "هایتی",
        label_fa: "هایتی",
        label_en: "Haiti",
        value:"Haiti"
      },
      {
        id: "92",
        label_ps: "هادوراس",
        label_fa: "هادوراس",
        label_en: "Honduras",
        value:"Honduras"
      },
      {
        id: "93",
        label_ps: "هانکانگ",
        label_fa: "هانکانگ",
        label_en: "Hong Kong",
        value:"Hong Kong"
      },
      {
        id: "94",
        label_ps: "هنگری",
        label_fa: "هنگری",
        label_en: "Hungary",
        value:"Hungary"
      },
      {
        id: "95",
        label_ps: "ایسلند",
        label_fa: "ایسلند",
        label_en: "Iceland",
        value:"Iceland"
      },
      {
        id: "96",
        label_ps: "هندوستان",
        label_fa: "هندوستان",
        label_en: "India",
        value:"India"
      },
      {
        id: "97",
        label_ps: "اندونیزیا",
        label_fa: "اندونیزیا",
        label_en: "Indonesia",
        value:"Indonesia"
      },
      {
        id: "98",
        label_ps: "ایران",
        label_fa: "ایران",
        label_en: "Iran",
        value:"Iran"
      },
      {
        id: "99",
        label_ps: "عراق",
        label_fa: "عراق",
        label_en: "Iraq",
        value:"Iraq"
      },
      {
        id: "100",
        label_ps: "ایرلند",
        label_fa: "ایرلند",
        label_en: "Ireland",
        value:"Ireland"
      },
      {
        id: "101",
        label_ps: "آیل اف من",
        label_fa: "آیل اف من",
        label_en: "Ail of man",
        value:"Ail of man"
      },
      {
        id: "102",
        label_ps: "اسراییل",
        label_fa: "اسراییل",
        label_en: "Israel",
        value:"Israel"
      },
      {
        id: "103",
        label_ps: "ایتالیا",
        label_fa: "ایتالیا",
        label_en: "Italy",
        value:"Italy"
      },
      {
        id: "104",
        label_ps: "جمائیکا",
        label_fa: "جمائیکا",
        label_en: "Jamaica",
        value:"Jamaica"
      },
      {
        id: "105",
        label_ps: "جاپان",
        label_fa: "جاپان",
        label_en: "Japan",
        value:"Japan"
      },
      {
        id: "106",
        label_ps: "جرسی",
        label_fa: "جرسی",
        label_en: "Jercy",
        value:"Jercy"
      },
      {
        id: "107",
        label_ps: "اردن",
        label_fa: "اردن",
        label_en: "Jordan",
        value:"Jordan"
      },
      {
        id: "108",
        label_ps: "قراقستان",
        label_fa: "قراقستان",
        label_en: "Kazakhstan",
        value:"Kazakhstan"
      },
      {
        id: "109",
        label_ps: "کینیا",
        label_fa: "کینیا",
        label_en: "Kenya",
        value:"Kenya"
      },
      {
        id: "110",
        label_ps: "کیربوتی",
        label_fa: "کیربوتی",
        label_en: "Kiribati",
        value:"Kiribati"
      },
      {
        id: "111",
        label_ps: "کوریای شمالی",
        label_fa: "کوریای شمالی",
        label_en: "North Korea",
        value:"North Korea"
      },
      {
        id: "112",
        label_ps: "کوریای جنوبی",
        label_fa: "کوریای جنوبی",
        label_en: "South Korea",
        value:"South Korea"
      },
      {
        id: "113",
        label_ps: "کویت",
        label_fa: "کویت",
        label_en: "Kuwait",
        value:"Kuwait"
      },
      {
        id: "114",
        label_ps: "قرغزستان",
        label_fa: "قرغزستان",
        label_en: "Kyrgyzstan",
        value:"Kyrgyzstan"
      },
      {
        id: "115",
        label_ps: "لاووس",
        label_fa: "لاووس",
        label_en: "Laos",
        value:"Laos"
      },
      {
        id: "116",
        label_ps: "لاتویا",
        label_fa: "لاتویا",
        label_en: "Latvia",
        value:"Latvia"
      },
      {
        id: "117",
        label_ps: "لبنان",
        label_fa: "لبنان",
        label_en: "Lebanon",
        value:"Lebanon"
      },
      {
        id: "118",
        label_ps: "لیسوتو",
        label_fa: "لیسوتو",
        label_en: "Lesotho",
        value:"Lesotho"
      },
      {
        id: "119",
        label_ps: "لایبیریا",
        label_fa: "لایبیریا",
        label_en: "Liberia",
        value:"Liberia"
      },
      {
        id: "120",
        label_ps: "لیبیا",
        label_fa: "لیبیا",
        label_en: "Libya",
        value:"Libya"
      },
      {
        id: "121",
        label_ps: "لیختینستاین",
        label_fa: "لیختینستاین",
        label_en: "Liechtenstein",
        value:"Liechtenstein"
      },
      {
        id: "122",
        label_ps: "لتوانیا",
        label_fa: "لتوانیا",
        label_en: "Lithuania",
        value:"Lithuania"
      },
      {
        id: "123",
        label_ps: "لوگزابورک",
        label_fa: "لوگزابورک",
        label_en: "Luxembourg",
        value:"Luxembourg"
      },
      {
        id: "124",
        label_ps: "مکاو",
        label_fa: "مکاو",
        label_en: "Macau",
        value:"Macau"
      },
      {
        id: "125",
        label_ps: "مقدونیه",
        label_fa: "مقدونیه",
        label_en: "North Macedonia",
        value:"North Macedonia"
      },
      {
        id: "126",
        label_ps: "مدغاسکر",
        label_fa: "مدغاسکر",
        label_en: "Madagascar",
        value:"Madagascar"
      },
      {
        id: "127",
        label_ps: "مالاوی",
        label_fa: "مالاوی",
        label_en: "Malawi",
        value:"Malawi"
      },
      {
        id: "128",
        label_ps: "مالیزیا",
        label_fa: "مالیزیا",
        label_en: "Malaysia",
        value:"Malaysia"
      },
      {
        id: "129",
        label_ps: "مالدیف",
        label_fa: "مالدیف",
        label_en: "Maldives",
        value:"Maldives"
      },
      {
        id: "130",
        label_ps: "مالی",
        label_fa: "مالی",
        label_en: "Mali",
        value:"Mali"
      },
      {
        id: "131",
        label_ps: "مالتا",
        label_fa: "مالتا",
        label_en: "Malta",
        value:"Malta"
      },
      {
        id: "132",
        label_ps: "جزایر مارشال",
        label_fa: "جزایر مارشال",
        label_en: "Marshall Islands",
        value:"Marshall Islands"
      },
      {
        id: "133",
        label_ps: "مارتینیک",
        label_fa: "مارتینیک",
        label_en: "Martinique",
        value:"Martinique"
      },
      {
        id: "134",
        label_ps: "موریتانیا",
        label_fa: "موریتانیا",
        label_en: "Mauritania",
        value:"Mauritania"
      },
      {
        id: "135",
        label_ps: "ماریشس",
        label_fa: "ماریشس",
        label_en: "Mauritius",
        value:"Mauritius"
      },
      {
        id: "136",
        label_ps: "مایوتی",
        label_fa: "مایوتی",
        label_en: "Mayotte",
        value:"Mayotte"
      },
      {
        id: "137",
        label_ps: "مکسیکو",
        label_fa: "مکسیکو",
        label_en: "Mexico",
        value:"Mexico"
      },
      {
        id: "138",
        label_ps: "مایکرونیسیا",
        label_fa: "مایکرونیسیا",
        label_en: "Mikronesien",
        value:"Mikronesien"
      },
      {
        id: "139",
        label_ps: "ملداوی",
        label_fa: "ملداوی",
        label_en: "Moldova",
        value:"Moldova"
      },
      {
        id: "140",
        label_ps: "موناکو",
        label_fa: "موناکو",
        label_en: "Monaco",
        value:"Monaco"
      },
      {
        id: "141",
        label_ps: "منگولیا",
        label_fa: "منگولیا",
        label_en: "Mongolia",
        value:"Mongolia"
      },
      {
        id: "142",
        label_ps: "مونتي نگرو",
        label_fa: "مونتي نگرو",
        label_en: "Montenegro",
        value:"Montenegro"
      },
      {
        id: "143",
        label_ps: "مونت سرات",
        label_fa: "مونت سرات",
        label_en: "Montserrat",
        value:"Montserrat"
      },
      {
        id: "144",
        label_ps: "مراکش",
        label_fa: "مراکش",
        label_en: "Morocco",
        value:"Morocco"
      },
      {
        id: "145",
        label_ps: "موزمبیک",
        label_fa: "موزمبیک",
        label_en: "Mozambique",
        value:"Mozambique"
      },
      {
        id: "146",
        label_ps: "میانمار",
        label_fa: "میانمار",
        label_en: "Myanmar",
        value:"Myanmar"
      },
      {
        id: "147",
        label_ps: "نمیبیا",
        label_fa: "نمیبیا",
        label_en: "Namibia",
        value:"Namibia"
      },
      {
        id: "148",
        label_ps: "ناورو",
        label_fa: "ناورو",
        label_en: "Nauru",
        value:"Nauru"
      },
      {
        id: "149",
        label_ps: "نیپال",
        label_fa: "نیپال",
        label_en: "Nepal",
        value:"Nepal"
      },
      {
        id: "150",
        label_ps: "هالند",
        label_fa: "هالند",
        label_en: "Netherlands",
        value:"Netherlands"
      },
      {
        id: "151",
        label_ps: "نیو کلیدونیا",
        label_fa: "نیو کلیدونیا",
        label_en: "New Caledonia",
        value:"New Caledonia"
      },
      {
        id: "152",
        label_ps: "نیوزیلاند",
        label_fa: "نیوزیلاند",
        label_en: "New Zealand",
        value:"New Zealand"
      },
      {
        id: "153",
        label_ps: "نیکاراگوا",
        label_fa: "نیکاراگوا",
        label_en: "Nicaragua",
        value:"Nicaragua"
      },
      {
        id: "154",
        label_ps: "نیجر",
        label_fa: "نیجر",
        label_en: "Niger",
        value:"Niger"
      },
      {
        id: "155",
        label_ps: "نایجیریا",
        label_fa: "نایجیریا",
        label_en: "Nigeria",
        value:"Nigeria"
      },
      {
        id: "156",
        label_ps: "نییو",
        label_fa: "نییو",
        label_en: "Neow",
        value:"Neow"
      },
      {
        id: "157",
        label_ps: "جزیرۀ نورفلک",
        label_fa: "جزیرۀ نورفلک",
        label_en: "Northern Mariana Islands",
        value:"Northern Mariana Islands"
      },
      {
        id: "158",
        label_ps: "ناروی",
        label_fa: "ناروی",
        label_en: "Norway",
        value:"Norway"
      },
      {
        id: "159",
        label_ps: "عمان",
        label_fa: "عمان",
        label_en: "Oman",
        value:"Oman"
      },
      {
        id: "160",
        label_ps: "پاکستان",
        label_fa: "پاکستان",
        label_en: "Pakistan",
        value:"Pakistan"
      },
      {
        id: "161",
        label_ps: "پالاو",
        label_fa: "پالاو",
        label_en: "Palau",
        value:"Palau"
      },
      {
        id: "162",
        label_ps: "فلسطین",
        label_fa: "فلسطین",
        label_en: "State of Palestine",
        value:"State of Palestine"
      },
      {
        id: "163",
        label_ps: "پاناما",
        label_fa: "پاناما",
        label_en: "Panama",
        value:"Panama"
      },
      {
        id: "164",
        label_ps: "پاپوانیوگینه",
        label_fa: "پاپوانیوگینه",
        label_en: "Papua New Guinea",
        value:"Papua New Guinea"
      },
      {
        id: "165",
        label_ps: "پارگوای",
        label_fa: "پارگوای",
        label_en: "Paraguay",
        value:"Paraguay"
      },
      {
        id: "166",
        label_ps: "پیرو",
        label_fa: "پیرو",
        label_en: "Peru",
        value:"Peru"
      },
      {
        id: "167",
        label_ps: "فلیپین",
        label_fa: "فلیپین",
        label_en: "Philippines",
        value:"Philippines"
      },
      {
        id: "168",
        label_ps: "پیکرآین",
        label_fa: "پیکرآین",
        label_en: "Pekarayen",
        value:"Pekarayen"
      },
      {
        id: "169",
        label_ps: "پولند",
        label_fa: "پولند",
        label_en: "Poland",
        value:"Poland"
      },
      {
        id: "170",
        label_ps: "پرتگال",
        label_fa: "پرتگال",
        label_en: "Portugal",
        value:"Portugal"
      },
      {
        id: "171",
        label_ps: "پرتوریکا",
        label_fa: "پرتوریکا",
        label_en: "Puerto Rico",
        value:"Puerto Rico"
      },
      {
        id: "172",
        label_ps: "قطر",
        label_fa: "قطر",
        label_en: "Qatar",
        value:"Qatar"
      },
      {
        id: "173",
        label_ps: "رییونین",
        label_fa: "رییونین",
        label_en: "Reonin",
        value:"Reonin"
      },
      {
        id: "174",
        label_ps: "رومانیا",
        label_fa: "رومانیا",
        label_en: "Romania",
        value:"Romania"
      },
      {
        id: "175",
        label_ps: "روسیه",
        label_fa: "روسیه",
        label_en: "Russian Federation",
        value:"Russian Federation"
      },
      {
        id: "176",
        label_ps: "رواندا",
        label_fa: "رواندا",
        label_en: "Rwanda",
        value:"Rwanda"
      },
      {
        id: "177",
        label_ps: "ساموا",
        label_fa: "ساموا",
        label_en: "Samoa",
        value:"Samoa"
      },
      {
        id: "178",
        label_ps: "سان مارینو",
        label_fa: "سان مارینو",
        label_en: "San Marino",
        value:"San Marino"
      },
      {
        id: "179",
        label_ps: "ساو توما",
        label_fa: "ساو توما",
        label_en: "Sao Tome and Príncipe",
        value:"Sao Tome and Príncipe"
      },
      {
        id: "180",
        label_ps: "سعودی عربستان",
        label_fa: "سعودی عربستان",
        label_en: "Saudi Arabia",
        value:"Saudi Arabia"
      },
      {
        id: "181",
        label_ps: "سنیگال",
        label_fa: "سنیگال",
        label_en: "Senegal",
        value:"Senegal"
      },
      {
        id: "182",
        label_ps: "سربیا",
        label_fa: "سربیا",
        label_en: "Serbia",
        value:"Serbia"
      },
      {
        id: "183",
        label_ps: "سیشل",
        label_fa: "سیشل",
        label_en: "Seychelles",
        value:"Seychelles"
      },
      {
        id: "184",
        label_ps: "سیرالیون",
        label_fa: "سیرالیون",
        label_en: "Sierra Leone",
        value:"Sierra Leone"
      },
      {
        id: "185",
        label_ps: "سینگاپور",
        label_fa: "سینگاپور",
        label_en: "Singapore",
        value:"Singapore"
      },
      {
        id: "186",
        label_ps: "سنت مارتین",
        label_fa: "سنت مارتین",
        label_en: "Saint-Martin",
        value:"Saint-Martin"
      },
      {
        id: "187",
        label_ps: "سلواکیا",
        label_fa: "سلواکیا",
        label_en: "Slovakia",
        value:"Slovakia"
      },
      {
        id: "188",
        label_ps: "سلووینیا",
        label_fa: "سلووینیا",
        label_en: "Slovenia",
        value:"Slovenia"
      },
      {
        id: "189",
        label_ps: "جزایر سلومن",
        label_fa: "جزایر سلومن",
        label_en: "Solomon Islands",
        value:"Solomon Islands"
      },
      {
        id: "190",
        label_ps: "سومالیا",
        label_fa: "سومالیا",
        label_en: "Somalia",
        value:"Somalia"
      },
      {
        id: "191",
        label_ps: "افریقا جنوبی",
        label_fa: "افریقا جنوبی",
        label_en: "South Africa",
        value:"South Africa"
      },
      {
        id: "192",
        label_ps: "سودان جنوبی",
        label_fa: "سودان جنوبی",
        label_en: "South Sudan",
        value:"South Sudan"
      },
      {
        id: "193",
        label_ps: "هسپانیه",
        label_fa: "هسپانیه",
        label_en: "Spain",
        value:"Spain"
      },
      {
        id: "194",
        label_ps: "سریلانکا",
        label_fa: "سریلانکا",
        label_en: "Sri Lanka",
        value:"Sri Lanka"
      },
      {
        id: "195",
        label_ps: "سودان",
        label_fa: "سودان",
        label_en: "Sudan",
        value:"Sudan"
      },
      {
        id: "196",
        label_ps: "سورینام",
        label_fa: "سورینام",
        label_en: "Suriname",
        value:"Suriname"
      },
      {
        id: "197",
        label_ps: "سوازیلند",
        label_fa: "سوازیلند",
        label_en: "Swaziland",
        value:"Swaziland"
      },
      {
        id: "198",
        label_ps: "سویدن",
        label_fa: "سویدن",
        label_en: "Sweden",
        value:"Sweden"
      },
      {
        id: "199",
        label_ps: "سویس",
        label_fa: "سویس",
        label_en: "Switzerland",
        value:"Switzerland"
      },
      {
        id: "200",
        label_ps: "سوریه",
        label_fa: "سوریه",
        label_en: "Syria",
        value:"Syria"
      },
      {
        id: "201",
        label_ps: "تایوان",
        label_fa: "تایوان",
        label_en: "Taiwan",
        value:"Taiwan"
      },
      {
        id: "202",
        label_ps: "تاجکستان",
        label_fa: "تاجکستان",
        label_en: "Tajikistan",
        value:"Tajikistan"
      },
      {
        id: "203",
        label_ps: "تانزانیا",
        label_fa: "تانزانیا",
        label_en: "Tanzania",
        value:"Tanzania"
      },
      {
        id: "204",
        label_ps: "تایلند",
        label_fa: "تایلند",
        label_en: "Thailand",
        value:"Thailand"
      },
      {
        id: "205",
        label_ps: "تیمور شرقی",
        label_fa: "تیمور شرقی",
        label_en: "Tibet",
        value:"Tibet"
      },
      {
        id: "206",
        label_ps: "تاگو",
        label_fa: "تاگو",
        label_en: "Togo",
        value:"Togo"
      },
      {
        id: "207",
        label_ps: "توکیلاو",
        label_fa: "توکیلاو",
        label_en: "Tuvalu",
        value:"Tuvalu"
      },
      {
        id: "208",
        label_ps: "تانگو",
        label_fa: "تانگو",
        label_en: "Tonga",
        value:"Tonga"
      },
      {
        id: "209",
        label_ps: "تونس",
        label_fa: "تونس",
        label_en: "Tunisia",
        value:"Tunisia"
      },
      {
        id: "210",
        label_ps: "ترکیه",
         label_fa: "ترکیه",
          label_en: "Turkey",
          value:"Turkey"
        
      },
      {
        id: "211",
        label_ps: "ترکمنستان",
        label_fa: "ترکمنستان",
        label_en: "Turkmenistan",
        value:"Turkmenistan"
      },
      {
        id: "212",
        label_ps: "تووالو",
        label_fa: "تووالو",
        label_en: "Tuvalu",
        value:"Tuvalu"
      },
      {
        id: "213",
        label_ps: "یوگاندا",
        label_fa: "یوگاندا",
        label_en: "Uganda",
        value:"Uganda"
      },
      {
        id: "214",
        label_ps: "اوکراین",
        label_fa: "اوکراین",
        label_en: "Ukraine",
        value:"Ukraine"
      },
      {
        id: "215",
        label_ps: "امارات متحده عربی",
        label_fa: "امارات متحده عربی",
        label_en: "United Arab Emirates",
        value:"United Arab Emirates"
      },
      {
        id: "216",
        label_ps: "بریتانیا",
        label_fa: "بریتانیا",
        label_en: "United Kingdom",
        value:"United Kingdom"
      },
      {
        id: "217",
        label_ps: "امریکا",
        label_fa: "امریکا",
        label_en: "United States",
        value:"United States"
      },
      {
        id: "218",
        label_ps: "یوروگوای",
        label_fa: "یوروگوای",
        label_en: "Uruguay",
        value:"Uruguay"
      },
      {
        id: "219",
        label_ps: "ازبکستان",
        label_fa: "ازبکستان",
        label_en: "Uzbekistan",
        value:"Uzbekistan"
      },
      {
        id: "220",
        label_ps: "وانیوتو",
        label_fa: "وانیوتو",
        label_en: "Vanuatu",
        value:"Vanuatu"
      },
      {
        id: "221",
        label_ps: "ونزویلا",
        label_fa: "ونزویلا",
        label_en: "Venezuela",
        value:"Venezuela"
      },
      {
        id: "222",
        label_ps: "ویتنام",
        label_fa: "ویتنام",
        label_en: "Vietnam",
        value:"Vietnam"
      },
      {
        id: "223",
        label_ps: "صحرای غربی",
        label_fa: "صحرای غربی",
        label_en: "Western Sahara",
        value:"Western Sahara"
      },
      {
        id: "224",
        label_ps: "یمن",
        label_fa: "یمن",
        label_en: "Yemen",
        value:"Yemen"
      },
      {
        id: "225",
        label_ps: "زامبیا",
        label_fa: "زامبیا",
        label_en: "Zambia",
        value:"Zambia"
      },
      {
        id: "226",
        label_ps: "زیمبابوی",
        label_fa: "زیمبابوی",
        label_en: "Zimbabwe",
        value:"Zimbabwe"
      },
    ];
  }
}
