import { Component, Input, OnInit, Output } from "@angular/core";
import { QuestionBase } from "../../application/base/question-base";
import { FormArray, FormGroup } from "@angular/forms";
import { ServiceFormsService } from "app/content/service-forms/services/serviceForms.service";
import { camelCase } from "@swimlane/ngx-datatable";
import { TranslateService } from "@ngx-translate/core";
import { faCloudUploadAlt } from "@fortawesome/free-solid-svg-icons";
import { DropzoneConfigInterface } from "ngx-dropzone-wrapper";
import swal from "sweetalert2";
import { LanguageService } from '@angular/language-service'
import { BaseFormComponent } from "app/core";
import { ImageCroppedEvent } from 'ngx-image-cropper';
import { environment } from "environments/environment";


const defaultConfig: DropzoneConfigInterface = {
  clickable: true,
  addRemoveLinks: true
};
@Component({
  selector: "app-application-field",
  templateUrl: "./application-field.component.html",
  styleUrls: ["./application-field.component.scss"],
})
export class ApplicationFieldComponent extends BaseFormComponent implements OnInit{
  @Input() question: QuestionBase<string>;
  @Input() form: FormGroup;
  @Input() centers:any[];
  @Input() formValue:any[];
  public singleUplodedFile:any[]=[];
  public multipleUplodedFile:any;
  imagePath: string;
  imageurls =[];


  // @Input() errors:any;
  dateType: string = "local";
  formControl;
  icons:any = {
    cloudUpload: faCloudUploadAlt
  };
  listOfPaths: string[];
  singleConfig: DropzoneConfigInterface = {
    ...defaultConfig,
    ...{
      maxFiles: 1
    }
  };
  multipleConfig: DropzoneConfigInterface = {
    ...defaultConfig,
    ...{
      maxFiles: 10
    }
  };
  errorMsg: any;
  provinces: any[];
  base64Image="";

  ngOnInit(): void {

    this.formControl = this.form.controls[this.question.name];
    if(this.formValue){
          this.setFieldsValue();
    }
  }

  public imageEndpointUrl(file) {
    return `${environment.serverUrl}/files/viewFile?path=${file}`;
  }

  removeImage(i,type) {
    if(type=='single'){
      this.singleUplodedFile.splice(i,1);
        if(this.question.type=="singleFileUpload"){
          this.form.get(this.question.name).setValue("");
        }
    }
    if(type=='multiple'){
      this.multipleUplodedFile.splice(i, 1);
    }
  }
  
  /**
   * following two functions are used for same
   * purpose, but last one is better.
   */
  get required() {
    return this.form.controls[this.question.name].valid;
  }
  get showRequired(){
    let reqFlag;
     let req = this.question.validations.filter((v) => {
       if(v.name == 'required'){
          reqFlag = true;
         
       }
     });
     return reqFlag;
  }
  get minLen() {
    return this.form.controls[this.question.name].valid;
  }
  get id() {
    return this.question.id;
  }
  constructor(
    private _serviceForms: ServiceFormsService,
    public _translate: TranslateService,
  ) {
    super();
  }
  onUploadInit(args: any): void {
    // onUploadInit
    console.log("on upload init =>", args);
  }

  onUploadError(args: any): void {
    swal
      .fire({
        title: this._translate.instant("File type error"),
        text: this._translate.instant(
          "You won't be able to upload this type of file"
        ),
        type: "warning",
        showCancelButton: false,
        cancelButtonColor: "#d33",
        confirmButtonColor: "#009da0",
        confirmButtonText: this._translate.instant("Ok"),
        cancelButtonText: this._translate.instant("Cancel")
      })
      .then(result => {
        console.log("on error =>", args);
      });

    // alert(args['1']);
  }
  onRemove(args: any, type: any): void {
    // onUploadError
    if (type == "single") {
      this.form.get(this.question.name).setValue("");
    }
  }

  onUploadSuccess(args: any, type: string): void {
    // onUploadSuccess
    this.listOfPaths = this.form.get(this.question.name).value || [];
    console.log("UPLOAD discription", args);
    if (type == "single") {
      this.form.get(this.question.name).setValue(args[1].path);
    }
    if (type == "multiple") {
      this.listOfPaths.push(args[1].path);

      this.form.get(this.question.name).setValue(this.listOfPaths);
    }
  }

  isValid() {

    let fname = this._translate.currentLang == "en"
          ? this.question.label_en
          :this. _translate.currentLang == "ps"
          ? this.question.label_ps
          : this.question.label_fa

    if(this.formControl.errors){
      if(this.formControl.errors.required){

        this.errorMsg = fname  + " " + this._translate.instant("is required");
       
        // return `${environment.serverUrl}${route}`;
      }
     else if(this.formControl.errors.minlength){
      this.errorMsg = fname  + " " + this._translate.instant("of length") + this.formControl.errors.minlength.requiredLength + " " + this._translate.instant("is required");
     }
     else if(this.formControl.errors.maxlength){
      this.errorMsg = fname + " " + this._translate.instant("of length") + this.formControl.errors.maxlength.requiredLength + " " + this._translate.instant("is allowed");;
     }
    }


    return (
      this.form.controls[this.question.name].valid ||
      this.form.controls[this.question.name].untouched
    );
  }

  getPadding(lan){
   if(lan == 'en'){
     return true;
   }else{
     return false;
   }
  } 

  direction(){
    return this._translate.currentLang == "en"
          ? 'ltr'
          :this. _translate.currentLang == "ps"
          ? 'rtl'
          : 'rtl'

  }
  changeDateType(dateType) {
    this.dateType = dateType;
  }



  //temporary
  changeCountry(question){
    console.log('Question',question);
    let api_link;
    question.validations.forEach((val) => {
        if(val.name === "validation_api"){
            api_link = val.value;
        }
    });
    this.getProvinces(api_link);
    console.log("field: the question is",api_link);
    
  }

  //temporary
  getProvinces(link) {
    this.isLoading = true;
    this._serviceForms.getProvinces(link).subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this.provinces = [];
          // this._center.warningMessage("No center found!", "Not found!");
        } else {
          this.provinces = data;
          this.setProvinces();
          console.log("provinces from API",data);
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }
  //temporary
  setProvinces() {
   //set the data to service file
   this._serviceForms.setApiProvinces(this.provinces);
  
  }

  imageChangedEvent: any = '';
  croppedImage: any = false;

  fileChangeEvent(event: any): void {
      this.imageChangedEvent = event;
      console.log("FILE CHANGED");
      this.base64Image='data:image/jpeg;base64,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';
  }
  imageCropped(event: ImageCroppedEvent,inputName) {
      this.croppedImage = event.base64;
      this.form.get(inputName).setValue(this.croppedImage);
  }
  imageLoaded(image: HTMLImageElement) {
      // show cropper
      console.log("IMAGE LOADED",image);
  }
  cropperReady() {
      // cropper ready
  }
  loadImageFailed() {
      // show message
  }
  setBase64(){
    this.base64Image='data:image/jpeg;base64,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';
  }
  handleKeyBoard(event,validation){
    let lang    = this.getLanguage(validation);
    if(!lang){
      return true;
    }
    let result = this.handleLanguage(event,lang);
   if(lang == 'numeric'){
     return result;
   }
    if(result ===true || result ===false){
      return true;
    }
   
    setTimeout(()=> {
      if(lang=='en'){
        event.target.value=event.target.value.replace("يال","");
      }
      event.target.value += result;
      console.log('THE FORM',this.form);
      this.form.get(this.question.name).setValue(event.target.value);
    }, 20);
    event.preventDefault();
    return this.handleLanguage(event,lang);
  }
  handleLanguage(e,language){
    if(language == 'en'){
      return this.handleEnglish(e);
    }
    if(language == 'fa'){
      return this.handlePashto(e);
    }
    console.log('NUMBER',language);
    if(language == 'numeric'){
      return this.handleNumber(e);
    }
   
  }
  handleEnglish(e){
   
    let englishKeyCodes = {
    
     65:"a",
     66:"b",
     67:"c",
     68:"d",
     69:"e",
     70:"f",
     71:"g",
     72:"h",
     73:"i",
     74:"j",
     75:"k",
     76:"l",
     77:"m",
     78:"n",
     79:"o",
     80:"p",
     81:"q",
     82:"r",
     83:"s",
     84:"t",
     85:"u",
     86:"v",
     87:"w",
     88:"x",
     89:"y",
     90:"z",
    };
    let englishKeyCodesShift = {
    189:"_",
    50:"@",
     65:"A",
     66:"B",
     67:"C",
     68:"D",
     69:"E",
     70:"F",
     71:"G",
     72:"H",
     73:"I",
     74:"J",
     75:"K",
     76:"L",
     77:"M",
     78:"N",
     79:"O",
     80:"P",
     81:"Q",
     82:"R",
     83:"S",
     84:"T",
     85:"U",
     86:"V",
     87:"W",
     88:"X",
     89:"Y",
     90:"Z",
    };
    let charCode = e.keyCode || e.charCode;
    console.log('charCode',charCode);
    let NumbersKeyCodes = {
      49: '1', 50: '2', 51: '3', 52: '4', 53: '5', 54: '6', 55: '7', 56: '8', 57: '9', 48: '0', 96: '0', 97: '1', 98: '2', 99: '3', 100: '4', 101: '5', 102: '6', 103: '7', 104: '8', 105: '9'
    };
    if (charCode === 8 || charCode === 32 || charCode === 9 || charCode === 39 || charCode === 37) {
    
        return true;
    }
    
    else if (e.shiftKey && englishKeyCodesShift[charCode]) {
      return  englishKeyCodesShift[charCode];
    }
    else if (englishKeyCodes[charCode]) {
      return englishKeyCodes[charCode];
    }
    else if(NumbersKeyCodes[charCode]){
      return NumbersKeyCodes[charCode];
    }
    else {
        return false;
    }
  }
  handlePashto(e){
      let PashtoKeyCodes = {
          220: 'پ', 59: 'ک', 65: 'ش', 66: 'ذ', 67: 'ز', 68: 'ی', 69: 'ث', 70: 'ب', 71: 'ل', 72: 'ا', 73: 'ه', 219: 'ج', 221: 'چ', 222: 'گ', 58: 'ک', 190: 'ږ', 188: 'و', 74: 'ت', 75: 'ن', 76: 'م', 77: 'ړ', 78: 'د', 79: 'خ', 80: 'ح', 81: 'ض', 82: 'ق', 83: 'س', 84: 'ف', 85: 'ع', 86: 'ر', 87: 'ص', 89: 'غ', 88: 'ط', 90: 'ظ', 186: 'ک'
      };
      let NumbersKeyCodes = {
          49: '1', 50: '2', 51: '3', 52: '4', 53: '5', 54: '6', 55: '7', 56: '8', 57: '9', 48: '0', 96: '0', 97: '1', 98: '2', 99: '3', 100: '4', 101: '5', 102: '6', 103: '7', 104: '8', 105: '9'
      };
      let SpecialKeyCodes = {
          //48 : ')',57 : '('
      }

      let PashtoKeyCodesShift = {
          65: 'ښ', 66: '‌', 67: 'ژ', 68: 'ي', 69: '', 70: 'پ', 71: 'أ', 72: 'آ', 73: '', 190: '.',
          74: 'ټ', 75: 'ڼ', 76: 'ة', 77: 'ؤ', 78: 'ډ', 79: 'ځ', 80: 'څ', 81: '', 82: '', 83: 'ۍ', 84: '', 85: '', 86: 'ء', 87: '', 89: '', 88: 'ې', 90: 'ئ'
      };

      let charCode = e.keyCode || e.charCode;
  
      if (charCode === 8 || charCode === 32 || charCode === 9 || charCode === 39 || charCode === 37) {
      
          return true;
      }
      else if (e.shiftKey && PashtoKeyCodesShift[charCode]) {
        return  PashtoKeyCodesShift[charCode];
      }
      else if (PashtoKeyCodes[charCode]) {
        return PashtoKeyCodes[charCode];
      }
      else if (e.shiftKey && SpecialKeyCodes[charCode]) {
          return SpecialKeyCodes[charCode];
      }
      else if(NumbersKeyCodes[charCode]){
        return NumbersKeyCodes[charCode];
      }
      else {
          return false;
      }
  }
  isEnglish(value){
    let keys = ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z'];
    return keys.indexOf(value.toLowerCase())!==-1;
  }
  handleNumber(e){
    let charCode = e.keyCode || e.charCode;
    console.log('CODE',charCode);
    let NumbersKeyCodes = {
      49: '1', 50: '2', 51: '3', 52: '4', 53: '5', 54: '6', 55: '7', 56: '8', 57: '9', 48: '0', 96: '0', 97: '1', 98: '2', 99: '3', 100: '4', 101: '5', 102: '6', 103: '7', 104: '8', 105: '9'
    };
    if(NumbersKeyCodes.hasOwnProperty(charCode)){
      return NumbersKeyCodes.hasOwnProperty(charCode);
    }
    return false;
  }
  
  private getLanguage(validationRules){
    console.log('Validation Rules',validationRules);
    let isDari = validationRules.find((d)=>d.name =='dari');
    let isEnglish = validationRules.find((d)=>d.name =='english');
    let isNumber = validationRules.find((d)=>d.name =='numeric');
    console.log('isENglish',isEnglish);
    console.log('isDari',isDari);
    if(isDari && isEnglish){
      console.log('FALSE');
      return false;
    }
    if(isDari){
      return 'fa';
    }
    if(isEnglish){
      return 'en';
    }
    if(isNumber){
      return 'numeric';
    }
    return false;
  }

  public setFieldsValue() {
    this.formValue.forEach((e)=>{
      if(e.name==this.question.name && e.type=="imageCropper"){
        this.croppedImage=this.imageEndpointUrl(e.value);
      }
      if(e.name==this.question.name && e.type=="singleFileUpload"){
        this.singleUplodedFile.push(e.value);
      }
      if(e.name==this.question.name && e.type=="multipleFileUpload"){
        this.multipleUplodedFile=e.value;
      }

    });
  }

}

