import { Component, Input, OnInit } from "@angular/core";
import { FormBuilder, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { TranslateService } from "@ngx-translate/core";
import { DepartmentService } from "app/content/departments/services/departments.service";
import { UserService } from "app/content/users/services/users.service";
import { BaseFormComponent, CountryService } from "app/core";
import { BreadcrumType } from "app/shared/breadcrum/breadcrum.component";
import { finalize } from "rxjs/operators";
import { OrganizationService } from "../../../organizations/services/organization.service";
import { CenterService } from "../../center.service";

@Component({
  selector: "app-create",
  templateUrl: "./create.component.html",
  styleUrls: ["./create.component.scss"],
})
export class CreateComponent extends BaseFormComponent implements OnInit {
  orgId: string;
  centerId: string;
  breadcrum: BreadcrumType[] = [];
  formValue: any;
  countries: any[];
  defaultCountry: any;
  orgs: any[];
  statuses: any[] = [
    { "english_name": "Active","pashto_name":"فعال","dari_name":"فعال","value": 1 },
    { "english_name": "Active","pashto_name":"غیرفعال","dari_name":"غیرفعال","value": 0 },
  ];

  appoints: any[] =[
    { "english_name": "Valid","pashto_name":"اجازه لری","dari_name":"اجازه داره","value": "1" },
    { "english_name": "Invalid","pashto_name":"اجازه نه لری","dari_name":"اجازه ندارد","value": "0" },
  ];
  showAppointmentSlots: boolean = false;

  constructor(
    private _center: CenterService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private formBuilder: FormBuilder,
    private _country: CountryService,
    private _org: OrganizationService,
    public _translate:TranslateService,
    public _userService:UserService
  ) {
    super();
    this.countries = this._country.countries;
    this.defaultCountry = this._country.defaultCountry;
    // this.getAllOrganizations();
  }

  ngOnInit() {
    this.orgId = this.activatedRoute.snapshot.paramMap.get("orgId");
    // this.orgId = (this.orgId)? this.activatedRoute.snapshot.paramMap.get("orgId") : String(this._userService.userOrgId);
    // this.centerId = this.activatedRoute.snapshot.paramMap.get("id");
    this.manageBreadcrum(this.orgId);
    this.createForm();

    // if (this.orgId && this.centerId) {
    //   this.formValue = this._center.getCenter;
    //   if(this.formValue){
    //     this.populateForm(this.formValue);
    //   }else{
    //     this.router.navigate(["/centers", this.orgId, "list"]);
    //   }
      
    // }
  }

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

  // getAllOrganizations() {
  //   this._org.getAll().subscribe((data: any) => {
  //     if (data.count == 0) {
  //       this._org.warningMessage("No organizations found.");
  //     } else {
  //       this.orgs = data;
  //     }
  //   });
  // }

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
      is_appointments_enabled: ["0", Validators.required],
      country: [this.defaultCountry.id, Validators.required],
      appointment_slots:[""],
      public_holidays:[""]
    });
  }

 
/**
 * submit center form
 */
  submit() {
    
      this.addCenter();
    
  }

  addCenter() {
    let data = this.form.value;
    data['organization_id'] = this.orgId;
    let formValue = data;
    this.isLoading = true;
    this.isSubmitting = true;
    this._center
      .addCenter(formValue)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          this._center.successMessage("Center added successfully!", "Added");
          this.router.navigate(["/centers", this.orgId, "list"]);
        },
        (error: any) => {
          this.error = error;
          this.isSubmitting = false;
        }
      );
  }



/**
 * 
 * @param value check if the appointments are available
 */
  checkIsAppointmentRequired(value){

    if(value.value == 1){
      this.showAppointmentSlots = true;
    }
    

  }
  
  // getLabel(){
  //   return this._translate.currentLang === "en"
  //                           ? "english_name"
  //                           : this._translate.currentLang === "fa"
  //                           ? "dari_name":
  //                            "pashto_name";
                    
  // }

  /** get action text for submit button */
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
