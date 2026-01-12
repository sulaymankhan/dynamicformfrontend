import { FormGroup } from '@angular/forms';
import { Component, OnInit, Input } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { finalize } from "rxjs/operators";
import { ServiceFormsService } from 'app/content/service-forms/services/serviceForms.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: "app-edit-process",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditProcessComponent
  extends BaseFormComponent
  implements OnInit {
  @Input() form: FormGroup;
  @Input() form_id: any;
  @Input() public formId;
  getDirection:any='rtl';
  constructor(
    private _serviceForms: ServiceFormsService,
    private activeModal: NgbActiveModal,
  ) {
    super();
  }

  ngOnInit() {
   console.log('current process form: ',this.form);
  }

  updateProcess(process: any) {
    process.form_id = this._serviceForms.formId;
    this._serviceForms
      .updateProcess(process)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          this._serviceForms.successMessage
          ("تصحیح پروسه  موفقانه تکمیل شد","تصحیح پروسه خدمات");
          this.activeModal.close();
        },
        (error: any) => {
          this.error = error;
        }
      );
  }
}
