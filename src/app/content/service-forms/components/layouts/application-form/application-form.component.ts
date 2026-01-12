import { Component, OnInit, Input, Output, EventEmitter } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { ServiceFormsService } from "app/content/service-forms/services/serviceForms.service";
import { QuestionBase } from "../../application/base/question-base";
import { ReCaptchaV3Service } from "ng-recaptcha";
import { FormBuilder, FormGroup,Validators,FormArray } from "@angular/forms";
import { TranslateService } from "@ngx-translate/core";

@Component({
  selector: "app-application-form",
  templateUrl: "./application-form.component.html",
  styleUrls: ["./application-form.component.scss"],
})

export class ApplicationFormComponent extends BaseFormComponent
  implements OnInit {
  @Input()
  public isSubmitting = false;
  payLoad: any;
  @Input() formMode: string;
  @Input() questions: QuestionBase<string>[] = [];
  @Output() result: EventEmitter<any> = new EventEmitter<Object>();
  captchaError: string;
  token: string;
  @Input() errors: any = {};
  @Input() is_center_required: boolean;
  @Input() centers: any[];
  @Input() formValue: any[];
  @Input() selectedCenterId: any;
  
  public selectedCenter: any;

  public appoints: any = [];
  public appointmentErrorMessage: any;
  public selectedAppointment: any;
  public selectedAppointmentDate: any;
  public selectedAppointmentSlot: any;
  public selectedSlot: any;
  activeButton: any;
  selectedMonthSlots: any[]=[];
  appointmentDetail: any[]=[];
  noAppointment: boolean;

  constructor(
    private _serviceForms: ServiceFormsService,
    public _translate:TranslateService,
    private recaptchaV3Service: ReCaptchaV3Service,
    private fb :FormBuilder
  ) {
    super();
  }

  ngOnInit() {
    
    this.form = this._serviceForms.toFormGroup(this.questions);

    if (this.is_center_required && this.formMode == 'create') {
      this.form.addControl('center_id', this.fb.control('', Validators.required));
    }

    if (this.formMode == "edit") {
      this.populateForm();
    }
  }

  // ngAfterViewInit(){
  //   if(this.formMode=="edit"){
  //     this.populateForm();
  //   }
  // }

  private populateForm() {
    
    var formData = {};
    for (let field of this.formValue) {
      formData[field.name] = field.value;
    }

    if (this.is_center_required) {
      this.form.addControl('center_id', this.fb.control(this.selectedCenterId, [Validators.required]));
    }
    console.log('formdata is :', formData);
    this.form.patchValue(formData)

  }

  centerChange(center) {
    this.appoints = [];
    this.selectedMonthSlots=[];
    this.selectedCenter=center;
    this.getAppoitments(center);

  }

  getAppoitments(id: any) {
    this._serviceForms.getAvailiableAppointments(id).subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this.appoints = [];
          this.noAppointment=true;
        }else{
          this.appoints = data;
          this.noAppointment=false;
          console.log('Appointment are :',this.appoints);
        }
      },
      (err: any) => {
        this._serviceForms.warningMessage(
          "No Appointments Available!",
          err.error.message
        );
        console.log(err);
      }
    );
  }

  manageAppointments(app) {
    this.selectedAppointmentDate = app.value;
    this.selectedAppointment = app;
  }

  submit() {
    this.recaptchaV3Service
      .execute("6LcsIloaAAAAAEC6FXzZWms5T8W9OqjY5_XA88pw")
      .subscribe((token) => {
        this.token = token;
        if (token != null) {
          const a = {
            create: this.addApplication,
            edit: this.putApplication,
          };
          a[this.formMode].call(this);
        } else {
          this.captchaError = "Captcha not resolved";
        }
      });
  }

  addApplication() {
    let formData = this.form.value;
  
    if(this.is_center_required){
      var me={};
      //appoint exist for this center
      if(this.selectedAppointmentSlot !=undefined || this.selectedAppointmentSlot!=null){
         me ={
          'center_id': this.selectedCenter,
          'appointment_date': this.selectedAppointmentSlot.appointment_date,
          'start_time': this.selectedAppointmentSlot.start,
          'end_time':this.selectedAppointmentSlot.end
        }
      }
      else{
        me ={
          'center_id': this.selectedCenter,
          'appointment_date': null,
        }
      }
      formData['appointment'] = me; 
    }
    
    this._serviceForms.setToken(this.token);
    this.result.emit(formData);
  }
  putApplication() {
    this.result.emit(this.form.value);
  }

  get getActionButtonText() {
    return this.formMode === "edit" ? "Update" : "Submit";
  }

  isVisible(question, form: FormGroup) {
    for (let v of question.validations) {
    
      if (v.name == "required_if") {
        try {
          let dependentField = JSON.parse(v.value);
          if(!dependentField || !dependentField.hasOwnProperty('fieldName')){
            return true;
          }
          let dependentFieldValue = form.get(dependentField.fieldName).value;
          if (dependentField.fieldValue == dependentFieldValue) {
            return true;
          } else if (
            dependentFieldValue &&
            typeof dependentFieldValue == "object"
          ) {
            if (
              dependentFieldValue.hasOwnProperty(dependentField.fieldValue) &&
              dependentFieldValue[dependentField.fieldValue]
            ) {
              return true;
            }
          }
          return false;
        } catch (error) {
          console.log("THE VALUE",v);
          console.log("ERROR", error);
        }
      }
    }

    return true;
  }



  getselectedAppointmentTimes(month) {
    this.selectedAppointmentDate =month;
    this.getAppointmentByMonth(month);
  }

  getAppointmentByMonth(month) {
    this.appoints.forEach((appointment: any, key: any) => {
      if (appointment.month == month) {
        this.selectedMonthSlots = appointment.times;
        console.log("appointment slots are" ,this.selectedMonthSlots);
      }
    });
  }

  setAppointmentSlot(slot) {
    this.selectedAppointmentSlot =slot;
    this.selectedSlot=slot.start;
    console.log('current select slot',this.selectedAppointmentSlot);
  }

  private createAppointmentForm() {
    if(this.formMode!="edit"){
      
    }
  }

  public checkForSubmit(){
    if(this.is_center_required){
      if(this.selectedCenter==null){
        return true;
      }
      if(this.selectedCenter!=null && this.appoints.length>0 && (this.selectedAppointmentDate==''||this.selectedAppointmentDate==null)){
        return true;
      }
      if(this.selectedCenter!=null && this.appoints.length>0 && (this.selectedAppointmentSlot==undefined ||this.selectedAppointmentSlot==null)){
        return true;
      }
    }
    return false
  }

  public getAppointmentDateClass(date){
    if(this.selectedAppointmentDate==date){
      return 'btn btn-primary rounded-0 btn-block appointmentSelectedButton';
    }
    return 'btn btn-outline-primary rounded-0 btn-block appointmentButton';
  }

  public getSlotClass(start){
    if(this.selectedSlot==start){
      return 'btn btn-primary rounded-0 btn-block slotSelectedButton';
    }
    return 'btn btn-outline-primary rounded-0 btn-block slotButton';
  }
}
