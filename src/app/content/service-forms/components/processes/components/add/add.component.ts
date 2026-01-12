import { Component, OnInit, OnChanges, Input } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { finalize } from "rxjs/operators";
import { ServiceFormsService } from 'app/content/service-forms/services/serviceForms.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-add-process",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddProcessComponent
  extends BaseFormComponent
  implements OnInit {
  @Input() public formId;
  getDirection:any='ltr';
  public serviceId;
 
  constructor(
    private _serviceForms: ServiceFormsService,
    private activeModal: NgbActiveModal,
    private activatedRoute: ActivatedRoute,
  ) {
    super();
  }

  ngOnInit() {
    console.log("process : ",this.formId)
    console.log("seviceId : ",this.serviceId)
    this.serviceId=localStorage.getItem('serviceIdWithinProcess');
    this.getDirection='rtl';
  }

  addProcess(process: any) {
    this.isLoading = true;
    this.isSubmitting = true;
    process.form_id = this._serviceForms.formId;
    process.service_id = this.serviceId;
    this._serviceForms
      .addProcess(process)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          this._serviceForms.successMessage("Process added successfully!");
          this._serviceForms.setProcessId(data.id);
          this._serviceForms.setFormId(data.form_id);
          this.activeModal.close();
        },
        
        (error: any) => {
          this.error = error;
        }
      );
  }
  
  
}