import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  ViewChild,
} from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { CountryService } from "app/core/services/country.service";
import { OrganizationService } from "app/content/organizations/services/organization.service";
import { WizardComponent, WizardStepComponent } from "angular-archwizard";
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";
import { ServiceFormsService } from '../../../services/serviceForms.service';
import { TranslateService } from "@ngx-translate/core";
import { ConsoleService } from "@ng-select/ng-select/lib/console.service";

@Component({
  selector: "app-form-form",
  templateUrl: "./form.component.html",
  styleUrls: ["./form.component.scss"],
})
export class FormFormComponent extends BaseFormComponent implements OnInit {
  @Input()
  public isSubmitting = false;
  @Input() formMode: string;
  @Input() formValue: any;
  @Output() result: EventEmitter<any> = new EventEmitter<Object>();
  @Input() error = false;
  public center_required:any[] = [
    {"english_name":"YES","pashto_name":"هو","dari_name":"بلی","value":1},
    {"english_name":"NO","pashto_name":"نه","dari_name":"نخیر","value":0}
  ];
  centers:any = [];
  showCenters: boolean;
  public is_center_required_status:any;
  constructor(private formBuilder: FormBuilder, 
    private activeModal: NgbActiveModal, 
    private _formService:ServiceFormsService,
    public _translate: TranslateService) {
    super();
  }

  ngOnInit() {
    this.createForm();
    if (this.formValue && this.formMode === "edit") {
      this.populateForm();
    }
    this.getCenters();
  }
  
  getCenters() {
    this._formService.getAllCenters().subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this.centers = [];
          this._formService.warningMessage("No center found!", "Not found!");
        } else {
          this.centers = data;
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  changeToggle(value){
     value == 1?this.showCenters = true : this.showCenters = false;
      
  }

  private createForm() {
    this.form = this.formBuilder.group({
      id: "",
      dari_name: ["", Validators.required],
      pashto_name: ["", Validators.required],
      english_name: ["", Validators.required],
      is_center_required:["0"],
      centers:[""],
      organization_id:[""],
      department_id:[""],
    });
  }

  private populateForm() {
    this.form.patchValue({
      id: this.formValue.id,
      dari_name: this.formValue.dari_name,
      pashto_name: this.formValue.pashto_name,
      english_name: this.formValue.english_name,
      centers:this.formValue.centers,
      organization_id:this.formValue.organization_id,
      department_id:this.formValue.department_id
    });
    if(this.formValue.is_center_required==1){
      this.showCenters=true;
      this.is_center_required_status=1;
    }else{
      this.is_center_required_status=0;
    }
  }

 

  submit() {

    console.log("latest form formvalue",this.form);
    const a = {
      create: this.addForm,
      edit: this.putForm,
    };

    /**
     * Submit based on the @formMode
     */
    a[this.formMode].call(this);
  }

  addForm() {
    this.result.emit(this.form.value);
  }
  putForm() {
    this.result.emit(this.form.value);
  }
  get getActionButtonText() {
    return this.formMode === "edit" ? "Update" : "Add";
  }

  close(){
    this.activeModal.close();
  }
}
