import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef,
  Renderer2,
} from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { CountryService } from "app/core/services/country.service";
import { OrganizationService } from "app/content/organizations/services/organization.service";
import { WizardComponent, WizardStepComponent } from "angular-archwizard";
import { ServiceFormsService } from "app/content/service-forms/services/serviceForms.service";
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";

import { TranslateService } from "@ngx-translate/core";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-field-form",
  templateUrl: "./field-form.component.html",
  styleUrls: ["./field-form.component.scss"],
})
export class FieldFormComponent extends BaseFormComponent implements OnInit {
  formFields: any[] = [];

  rules: any[] = [
    {
      label: "Required",
      value: "required",
      condition: false,
    },
    {
      label: "Required if",
      value: "required_if",
      condition: false,
    },
    {
      label: "Maximum",
      value: "max",
      condition: true,
    },
    {
      label: "Minimum",
      value: "min",
      condition: true,
    },
    {
      label: "Dari/Pashto Language Only",
      value: "dari",
      condition: true,
    },
    {
      label: "English Language Only",
      value: "english",
      condition: true,
    },
    {
      label: "Number Only",
      value: "numeric",
      condition: true,
    },
    {
      label: "Validate API",
      value: "validation_api",
      condition: true,
    },
  ];
  types: any[] = [
    {
      label: "Text Box",
      value: "textBox",
      options: false,
    },
    {
      label: "Textarea",
      value: "textAreaBox",
      options: false,
    },
    {
      label: "Radio Options",
      value: "radioBox",
      options: true,
    },
    {
      label: "Radio Buttons",
      value: "radioButton",
      options: true,
    },
    {
      label: "Select-single/Country-list",
      value: "selectBox",
      options: true,
    },
    {
      label: "Country/Province/District",
      value: "afgProvincesAutoCompleteSelectBox",
      options: false,
    },
    {
      label: "Select - Multiple",
      value: "selectMultipleBox",
      options: true,
    },
    {
      label: "Shamsi Date Picker",
      value: "shamsiDateBox",
      options: false,
    },
    {
      label: "Gregorian Date Picker",
      value: "gregorianDateBox",
      options: false,
    },
    {
      label: "Gregorian & Shamsi Date Date Picker",
      value: "dateBox",
      options: false,
    },
    {
      label: "Center - Appointment",
      value: "center",
      options: false,
    },

    {
      //the testing field
      label: "Checkbox-single/multiple ",
      value: "checkBox",
      options: true,
    },
    {
      label: "Image upload with Crop option",
      value: "imageCropper",
      options: false,
    },
    {
      label: "File upload - single",
      value: "singleFileUpload",
      options: false,
    },
    {
      label: "File upload - multiple",
      value: "multipleFileUpload",
      options: false,
    },
    {
      label: "Instruction Field",
      value: "instruction",
      options: false,
    },
    // {
    //   label: "Password Field",
    //   value: "passwordField",
    //   options: false,
    // },
  ];

  @Input()
  public isSubmitting = false;
  public optionFormGroup: any;
  public ruleFormGroup: any;
  public options: any[] = [];
  public validations: any[] = [];
  optionHeader: string[] = [
    "Label in English",
    "Label in Pashto",
    "Label in Dari",
    "Value",
    "actions",
  ];
  colLen: number = 0;
  ruleHeader: string[] = ["Rule", "Condition"];

  @ViewChild(WizardComponent)
  public wizard: WizardComponent;

  @ViewChild("value", { static: true }) value;

  @Input() formMode: string;
  @Input() formValue: any;
  @Output() result: EventEmitter<any> = new EventEmitter<Object>();
  countryFlag: boolean = false;
  countryList: any[] = [];
  checkedFlag: boolean = true;
  instructionFlag: boolean = false;
  InstructionsEn: any;
  InstructionsPs: any;
  InstructionsFa: any;
  parameterValue: any;
  jsonDoc: any;
  optionForm: FormGroup;
  @Input() formId: string;
  selectedField: any[] = [];
  fieldName: any;
  fieldValue: any;

  constructor(
    private formBuilder: FormBuilder,
    public _organization: OrganizationService,
    private _country: CountryService,
    private activeModal: NgbActiveModal,
    private _serviceForms: ServiceFormsService,
    private renderer: Renderer2,
    public _translate: TranslateService,
    private activatedRoute: ActivatedRoute
  ) {
    super();
    this.countryList = _serviceForms.countryList;
  }

  ngOnInit() {
    this.createForm();
    this.createOptionForm();
    this.setOptionFormGroup();
    this.setRuleFormGroup();
    if (this.formMode === "edit") {
      this._serviceForms.setFieldId(this.formValue.id);
      this.formValue && this.populateForm();
    }

    let inputForm = this.form;
    console.log("the form instruction", inputForm);

    if (inputForm.value.type === "instruction") {
      this.form.markAsDirty();
      this.instructionFlag = true;
      this.InstructionsEn = inputForm.value.options[0];
      this.InstructionsFa = inputForm.value.options[2];
      this.InstructionsPs = inputForm.value.options[1];
    }
    console.log("formID" ,this.formId);
  }

  /**
   * Next step in the wizard
   */
  async next() {
    if (this.form.dirty) {
      await this.submit();
    }
    this.wizard.goToNextStep();
  }

  /**
   * Option group & validation group sections
   */
  setOptionFormGroup() {
    this.optionFormGroup = {
      label_en: "",
      label_ps: "",
      label_fa: "",
      value: "",
    };
  }
  setRuleFormGroup() {
    this.ruleFormGroup = {
      name: null,
      value: "",
      field_id: "",
    };
  }

  /**
   *
   * @param i delete an option from the option list
   */
  deleteOption(i) {
    this.options.splice(i, 1);
    this.form.markAsDirty();
  }

  /**
   *
   * @param option update the option entry
   * @param index
   */
  updateOption(option: any, index: any) {
    this.options.splice(index, 1);
    this.form.markAsDirty();
    this.optionForm.setValue({
      label_en: option.label_en,
      label_ps: option.label_ps,
      label_fa: option.label_fa,
      value: option.value,
    });
  }

  /**
   * return option list of a field
   */
  get areOptionsAvailable() {
    let type: any = this.types.filter(
      (type) => type.value === this.form.get("type").value
    );
    if (type.length > 0) {
      return type[0].options;
    }
    return;
  }

  /**
   * add new entry to option list
   */
  addToOptionList() {
    console.log("ADDING",this.optionFormGroup);
    this.options.push(this.optionFormGroup);
    this.setOptionFormGroup();
    this.form.markAsDirty();
    console.log('OPTIONS',this.options);
  }

  /**
   * add entry to validation list of a field
   */
  addToValidationList() {
    if (this.ruleFormGroup.name === "required") {
      this.ruleFormGroup.value = "required";
    }
    if (this.ruleFormGroup.name === "validation_api") {
      let value = this.ruleFormGroup.value + "?" + this.parameterValue + "=";
      this.ruleFormGroup.value = value;
    }

    if (this.ruleFormGroup.name === "required_if") {
      let value = JSON.stringify({
        fieldName: this.fieldName,
        fieldValue: this.fieldValue,
      });
      this.ruleFormGroup.value = value;
    }
    console.log("the validation string: ", this.ruleFormGroup);

    this.saveValidation(this.ruleFormGroup);
  }

  /**
   *
   * @param validation save validation entry to database
   */
  saveValidation(validation) {
    validation.field_id = this._serviceForms.fieldId;
    this._serviceForms.addValidation(validation).subscribe(
      (data: any) => {
        this._serviceForms.successMessage(
          "Validation added for field!",
          "Added!"
        );
        this.validations.push(data);
        this.setRuleFormGroup();
      },
      (error: any) => {
        this.error = error;
        this.setRuleFormGroup();
      }
    );
  }

  /**
   *
   * @param index delete validation entry
   * @param id
   */
  deleteValidation(index, id) {
    this._serviceForms.deleteValidation(id).subscribe(
      (data: any) => {
        this.validations.splice(index, 1);
      },
      (error: any) => {
        this.error = error;
      }
    );
  }

  /**
   * create field form
   */

  private createForm() {
    this.form = this.formBuilder.group({
      id: "",
      name: this.name,
      type: [, Validators.required],
      column_width: ["", Validators.required],
      label_en: ["", Validators.required],
      label_ps: ["", Validators.required],
      label_fa: ["", Validators.required],
      options: [this.options],
      country: [""],
    });
  }

  /**
   * populate field form for updating
   */
  private populateForm() {
    this.options = [...this.formValue.options];
    this.validations = [...this.formValue.validations];
    let column_width = this.formValue.column_width;
    this.colLen = column_width;

    if (this.options.length > 225) {
      this.countryFlag = true;
      this.form.get("country").setValue("checked");
    }

    this.form.patchValue({
      id: this.formValue.id,
      name: this.formValue.name,
      type: this.formValue.type,
      label_en: this.formValue.label_en,
      label_ps: this.formValue.label_ps,
      label_fa: this.formValue.label_fa,
      options: this.options,
    });
  }

  /**
   * Validation dropdown change
   */
  validationTypeChange(value) {
    if (value.value == "required_if") {
      this.getFormFields(this.formId);
    }
  }

  /**
   *
   * @param formId Get all fields related to the form
   */
  getFormFields(formId: string) {
    this.isLoading = true;
    this._serviceForms.getFormById(formId).subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this._serviceForms.warningMessage("No form found!", "Not found!");
        } else {
          this.formFields = data.elements.filter((e) => {
            return e.options.length > 0 ? e : "";
          });
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  /**
   * Get Selected field values
   */

  getFieldValues(value) {
    this.fieldName = value;
    let fiterFields = this.formFields.filter((f) => {
      if (f.name == value) {
        this.selectedField = f.options;
      }
    });
  }

  getSelectedFieldValue(value) {
    this.fieldValue = value;
    console.log("the selected field value: ", value);
  }

  /**
   * Create form for option fields
   */
  private createOptionForm() {
    this.optionForm = this.formBuilder.group({
      label_fa: [, Validators.required],
      label_ps: ["", Validators.required],
      label_en: ["", Validators.required],
      value: ["", Validators.required],
    });
  }

  /**
   * submit field form
   */
  async submit() {
    const a = {
      create: this.addField,
      edit: this.putField,
    };

    /**
     * Submit based on the @formMode
     */
    a[this.formMode].call(this);
  }

  /**
   * add new field related to a form
   */
  addField() {
    if (this.instructionFlag) {
      this.options.push(this.InstructionsEn);
      this.options.push(this.InstructionsPs);
      this.options.push(this.InstructionsFa);
    }
    this.result.emit(this.form.value);
  }

  /**
   * update field
   */
  putField() {
    //this.options.length = 0;

    console.log("the options are", this.options);

    if (this.instructionFlag) {
      this.options.push(this.InstructionsEn);
      this.options.push(this.InstructionsPs);
      this.options.push(this.InstructionsFa);
    }

    this.result.emit(this.form.value);
  }

  /**
   *
   * @param ct Check if the selected field is
   * either selectBox or instruction field
   * to show hide new sections in the form
   */
  checkType(ct) {
    if (ct.value == "selectBox") {
      this.countryFlag = true;
    } else {
      this.countryFlag = false;
    }
    if (ct.value == "instruction") {
      this.instructionFlag = true;
    } else {
      this.instructionFlag = false;
    }
  }

  /**
   *
   * @param cs Check if the country list
   * checkboax is checked,
   * based on the selected/uuselected checkbox
   * display country options
   */
  cheangeState(cs) {
    if (cs.target.checked) {
      console.log('country list',this.countryList);
      this.checkedFlag = false;
      for (let i = 0; i < this.countryList.length; i++) {
        this.optionFormGroup.label_en = this.countryList[i].label_en;
        this.optionFormGroup.label_ps = this.countryList[i].label_ps;
        this.optionFormGroup.label_fa = this.countryList[i].label_fa;
        this.optionFormGroup.value = this.countryList[i].id;
        this.options.push(this.optionFormGroup);
        this.setOptionFormGroup();
      }
      this.options = this.countryList;
      this._serviceForms.setCountryFlag(true);
    } else {
      this.checkedFlag = true;
      this.options = [];
      this._serviceForms.setCountryFlag(false);
    }
  }

  /**
   * close field form active modal
   */
  close() {
    this.activeModal.dismiss();
  }

  /**
   * Getter function part
   */
  get name() {
    let str = "_" + Math.random().toString(36).substr(2, 15);
    return str;
  }
  get getActionButtonText() {
    return this.formMode === "edit" ? "Update" : "Save";
  }

  get getDirection() {
    if (
      this._translate.currentLang == "ps" ||
      this._translate.currentLang == "fa"
    ) {
      return "rtl";
    }
    if (this._translate.currentLang == "en") {
      return "ltr";
    }
  }
}
