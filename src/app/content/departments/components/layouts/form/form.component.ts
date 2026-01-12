import {
  Component,
  OnInit,
  OnChanges,
  Input,
  Output,
  EventEmitter,
} from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import {
  FormBuilder,
  Validators,
  AbstractControl,
  ValidatorFn,
} from "@angular/forms";
import { DropzoneConfigInterface } from "ngx-dropzone-wrapper";
import { CountryService } from "app/core/services/country.service";
import { environment } from "environments/environment";
import { OrganizationService } from "app/content/organizations/services/organization.service";

const defaultConfig: DropzoneConfigInterface = {
  clickable: true,
  addRemoveLinks: true,
};

@Component({
  selector: "app-department-form",
  templateUrl: "./form.component.html",
  styleUrls: ["./form.component.scss"],
})
export class OrganizationFormComponent
  extends BaseFormComponent
  implements OnInit {
  @Input() isSubmitting;
  singleConfig: DropzoneConfigInterface = {
    ...defaultConfig,
    ...{
      maxFiles: 1,
    },
  };

  countries: any[];
  defaultCountry: any;
  @Input() formMode: string;
  @Input() formValue: any;
  @Output() result: EventEmitter<any> = new EventEmitter<Object>();
  constructor(
    private formBuilder: FormBuilder,
    public _organization: OrganizationService,
    private _country: CountryService
  ) {
    super();
  }

  ngOnInit() {
    this.countries = this._country.countries;
    this.defaultCountry = this._country.defaultCountry;
    this.createForm();
    if (this.formMode === "edit") {
      this.formValue && this.populateForm();
    }
  }

  onUploadInit(args: any): void {
    // onUploadInit
    console.log("on upload init =>", args);
  }

  onUploadError(args: any): void {
    // onUploadError
    console.log("on error =>", args);
  }

  onUploadSuccess(args: any): void {
    // onUploadSuccess
    this.form.get("logo").setValue(args[1].path);
    this.form.markAsDirty();
  }
  private createForm() {
    this.form = this.formBuilder.group({
      id: "",
      english_name: ["", Validators.required],
      pashto_name: ["", Validators.required],
      dari_name: ["", Validators.required],
      contact_no: ["", Validators.required],
      email: ["", [Validators.required, Validators.email]],
      address1: ["", Validators.required],
      address2: [""],
      city: ["", Validators.required],
      postcode: ["", Validators.required],
      country: [this.defaultCountry.id, Validators.required],
      logo: ["", Validators.required],
      accepts_online_payments: ["0", Validators.required],
    });
  }

  private populateForm() {
    this.form.setValue({
      id: this.formValue.id,
      english_name: this.formValue.english_name,
      pashto_name: this.formValue.pashto_name,
      dari_name: this.formValue.dari_name,
      contact_no: this.formValue.contact_no,
      email: this.formValue.email,
      address1: this.formValue.address1,
      address2: this.formValue.address2,
      city: this.formValue.city,
      postcode: this.formValue.postcode,
      country: this.formValue.country,
      logo: this.formValue.logo,
      accepts_online_payments: this.formValue.accepts_online_payments.toString(),
    });
  }
  submit() {
    const a = {
      create: this.addDepartment,
      edit: this.putDepartment,
    };

    /**
     * Submit based on the @formMode
     */
    a[this.formMode].call(this);
  }

  addDepartment() {
    this.result.emit(this.form.value);
  }
  putDepartment() {
    this.result.emit(this.form.value);
  }

  get getActionButtonText() {
    return this.formMode === "edit" ? "Update" : "Add";
  }
  get imageEndpointUrl() {
    return `${environment.serverUrl}/files/viewFile?path=`;
  }
}
