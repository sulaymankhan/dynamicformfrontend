import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  ViewChild,
} from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { FormBuilder, FormControl, Validators } from "@angular/forms";
import { DropzoneConfigInterface } from "ngx-dropzone-wrapper";
import { environment } from "environments/environment";
import { ServiceFormsService } from 'app/content/service-forms/services/serviceForms.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute } from '@angular/router';



@Component({
  selector: "app-process-form",
  templateUrl: "./form.component.html",
  styleUrls: ["./form.component.scss"],
})
export class ProcessFormComponent
  extends BaseFormComponent
  implements OnInit {
  
 @Input()
  public roles: Array<any> = [];
  public processes: Array<any> = [];
  public organizations: Array<any> = [];
  @Input() formMode: string;
  @Input() formId;
  @Input() formValue: any;
  @Input() serviceId: any;
  @Input() isSubmitting = false;
  @Output() result: EventEmitter<any> = new EventEmitter<Object>();
  private myvar:any;
  constructor(
    private formBuilder: FormBuilder,
    public _serviceForms: ServiceFormsService,
    private activeModal: NgbActiveModal,
    private activatedRoute: ActivatedRoute,
 ) {
    super();
   
  }

  ngOnInit() {
    
    this.createForm();
    this.getAllRoles();
    this.serviceId=localStorage.getItem('serviceIdWithinProcess');
    this.getAllProcesses(localStorage.getItem('serviceIdWithinProcess'));
    console.log("Form Id : ",this.formId)
    if (this.formMode === "edit") {
      this._serviceForms.setProcessId(this.formValue.id);
      this.formValue && this.populateForm();
    } 
    
  }
  private createForm() {
    this.form = this.formBuilder.group({
      id: "",
      english_name: ["", Validators.required],
      pashto_name: ["", Validators.required],
      dari_name: ["", Validators.required],
      roles: ["", Validators.required],
      service_id: [localStorage.getItem('serviceIdWithinProcess')],
      process_order: 0,
      actions: [[]],
      options: this.formBuilder.group({
        file_upload_required : [false, [Validators.required]],
        allow_public_edit: [false, [Validators.required]],
      })
      
    });
  }

  private populateForm() {
    
    this.form.patchValue({
      id: this.formValue.id,
      english_name: this.formValue.english_name,
      pashto_name: this.formValue.pashto_name,
      dari_name: this.formValue.dari_name,
      roles:this.formValue.roles,
      service_id : this.formValue.service_id,
      actions:this.formValue.actions,
      options : {
        allow_public_edit: this.formValue.options.allow_public_edit,
        file_upload_required: this.formValue.options.file_upload_required
      },
      process_order: this.formValue.process_order,
     
    });
  }
  
  submit() {
    const a = {
      create: this.addPro,
      edit: this.putPro,
    };

    /**
     * Submit based on the @formMode
     */
    a[this.formMode].call(this);
  }
  // close() {
  //   this.activeModal.dismiss();
  // }
  

  addPro() {
    this.result.emit(this.form.value);
  }
  putPro() {

    this.result.emit(this.form.value);
  }
  

  get getActionButtonText() {
    return this.formMode === "edit" ? "Update" : "Add";
  }
  
  getAllRoles() {
    this.isLoading = true;
    this._serviceForms.getRoles().subscribe(
      (data: any) => {
        console.log("roles", data);
        this.isLoading = false;
        if (data.length == 0) {
          this._serviceForms.warningMessage("No roles found!", "Not found!");
        } else {
          this.roles = data
          console.log("getAllRoles ->  this.roles", this.roles)
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }
  
  getAllProcesses(serId) {
    this.isLoading = true;
    this._serviceForms.getServiceProcesses(serId).subscribe(
      (data: any) => {
        this.isLoading = false;
        this.processes = data;
        console.log("Process List inside Edit process Modal",data)
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  close() {
    this.activeModal.dismiss();
  }
}
