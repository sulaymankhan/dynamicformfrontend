import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { BaseFormComponent, CountryService } from 'app/core';
import { BreadcrumType } from 'app/shared/breadcrum/breadcrum.component';
import { finalize } from 'rxjs/operators';
import { CenterService } from '../../center.service';

@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.scss']
})
export class EditComponent extends BaseFormComponent implements OnInit {
  orgId: any;
  centerId: any;

  statuses: any[] = [
    { "english_name": "Active","pashto_name":"فعال","dari_name":"فعال","value": 1 },
    { "english_name": "Active","pashto_name":"غیرفعال","dari_name":"غیرفعال","value": 0 },
  ];

  appoints: any[] =[
    { "english_name": "Valid","pashto_name":"اجازه لری","dari_name":"اجازه داره","value": 1 },
    { "english_name": "Invalid","pashto_name":"اجازه نه لری","dari_name":"اجازه ندارد","value": 0 },
  ];
  showAppointmentSlots: boolean;

  countries: any[];
  defaultCountry: any;
  breadcrum: BreadcrumType[] = [];
  formValue: FormGroup;

  constructor(private activatedRoute: ActivatedRoute,
     public _translate:TranslateService,
     private _center: CenterService,
     private _country: CountryService,
     private formBuilder: FormBuilder,
     private router: Router,
     ) { 
    super();
    this.orgId = this.activatedRoute.snapshot.paramMap.get("orgId");
    this.centerId = this.activatedRoute.snapshot.paramMap.get("id");
    this.getCenterById(this.centerId);
  }


  ngOnInit(): void {
    this.countries = this._country.countries;
    this.defaultCountry = this._country.defaultCountry;
    this.manageBreadcrum(this.orgId);
    this.createForm();
    
  }




  /**
   * 
   * @param Id get the center to update
   */

   getCenterById(id: any) {
    this._center.getCenterById(id).subscribe(
      (data: any) => {
        this.isLoading = false;
        if (!data) {
          this._center.warningMessage("No center found!", "Not found!");
        } else {
          this.formValue = data;
          data.is_appointments_enabled == 1? this.showAppointmentSlots = true: this.showAppointmentSlots = false;
          this.populateForm(this.formValue);
          console.log("the selected center si: ",this.formValue);
          
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  /**
   * 
   * @param value breadcrumb links
   */

   manageBreadcrum(orgId) {
    let customUrl = "/centers/" + orgId + "/list";
    this.breadcrum.push(
      {
        label: "Centers",
        url: customUrl,
      },
      {
        label: "Add Center",
      }
    );
  }



    /** create form for update */
    private createForm() {
      this.form = this.formBuilder.group({
        id: "",
        english_name: ["", Validators.required],
        pashto_name: ["", Validators.required],
        dari_name: ["", Validators.required],
        contact_no: ["", Validators.required],
        email: ["", [Validators.required, Validators.email]],
        address1: ["", Validators.required],
        status: ["", Validators.required],
        city: ["", Validators.required],
        postcode: ["", Validators.required],
        is_appointments_enabled: ["", Validators.required],
        country: [this.defaultCountry.id, Validators.required],
        appointment_slots:[""],
        public_holidays:[""]
      });
    }
  
  /**
   * 
   * @param value populate form value
   */

   private populateForm(formValue) {

    this.form.patchValue({
      id: formValue.id,
      english_name: formValue.english_name,
      pashto_name: formValue.pashto_name,
      dari_name: formValue.dari_name,
      contact_no: formValue.contact_no,
      email: formValue.email,
      address1: formValue.address1,
      status: formValue.status,
      city: formValue.city,
      postcode: formValue.postcode,
      organization_id: formValue.organization_id,
      is_appointments_enabled: formValue.is_appointments_enabled,
      country: formValue.country,
      appointment_slots: formValue.appointment_slots,
      public_holidays: formValue.public_holidays,
    });
  }

  /**
   * Show hide appointment slots
   */
   checkIsAppointmentRequired(value){

    if(value.value == 1){
      this.showAppointmentSlots = true;
    }
    

  }

  /**
   * update center
   */

   updateCenter() {
    let formValue = this.form.value;
    this.isLoading = true;
    this.isSubmitting = true;

    this._center
      .updateCenter(formValue)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          this._center.successMessage(
            "Center updated successfully!",
            "Updated"
          );
          this.router.navigate(["/centers", this.orgId, "list"]);
        },
        (error: any) => {
          this.error = error;
          this.isSubmitting = false;
        }
      );
  }

  /**
   * the text on submit button
   */
  get getActionButtonText() {
    let text;
    if (this.orgId && this.centerId) {
      text = "Update";
    } else {
      text = "Add";
    }
    return text;
  }
}
