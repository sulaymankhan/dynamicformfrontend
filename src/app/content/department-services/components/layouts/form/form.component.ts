import { Component, OnInit, Input, Output, EventEmitter } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { FormBuilder, Validators } from "@angular/forms";
import { CountryService } from "app/core/services/country.service";
import { OrganizationService } from "app/content/organizations/services/organization.service";
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";

@Component({
  selector: "app-service-form",
  templateUrl: "./form.component.html",
  styleUrls: ["./form.component.scss"],
})
export class ServiceFormComponent extends BaseFormComponent implements OnInit {
  @Input() isSubmitting;

  types: any[] = [
    {
      value: "online_form",
      label: "Online form",
    },
  ];
  @Input() formMode: string;
  @Input() formValue: any;
  @Output() result: EventEmitter<any> = new EventEmitter<Object>();
  constructor(
    private formBuilder: FormBuilder,
    public _organization: OrganizationService,
    private _country: CountryService,
    private activeModal: NgbActiveModal,
  ) {
    super();
  }

  ngOnInit() {
    this.createForm();
    if (this.formMode === "edit") {
      this.formValue && this.populateForm();
    }
  }

  private createForm() {
    this.form = this.formBuilder.group({
      id: "",
      name: ["", Validators.required],
      type: [, Validators.required],
      organization_id: "",
    });
  }

  private populateForm() {
    this.form.setValue({
      id: this.formValue.id,
      name: this.formValue.name,
      type: this.formValue.type,
      organization_id: this.formValue.organization_id,
    });
  }
  submit() {
    const a = {
      create: this.addService,
      edit: this.putService,
    };

    /**
     * Submit based on the @formMode
     */
    a[this.formMode].call(this);
  }

  addService() {
    this.result.emit(this.form.value);
  }
  putService() {
    this.result.emit(this.form.value);
  }

  get getActionButtonText() {
    return this.formMode === "edit" ? "Update" : "Add";
  }

  close(){
    
      this.activeModal.dismiss();
    
  }
}
