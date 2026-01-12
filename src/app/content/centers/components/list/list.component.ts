import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { TranslateService } from "@ngx-translate/core";
import { ColumnMode } from "@swimlane/ngx-datatable";
import { BaseFormComponent, LanguageService } from "app/core";
import { BreadcrumType } from "app/shared/breadcrum/breadcrum.component";
import swal from "sweetalert2";
import {Location} from '@angular/common';
import { CenterService } from '../../center.service';
import { UserService } from "app/content/users/services/users.service";

@Component({
  selector: "app-list",
  templateUrl: "./list.component.html",
  styleUrls: ["./list.component.scss"],
})
export class ListComponent extends BaseFormComponent implements OnInit {
  departments: any[];
  orgId: string;
  adminOrgId: string;
  ColumnMode = ColumnMode;
  isTableView: boolean = true;
  currentStyles: string[] = [];
  title: string;
  searchKeyword: string;
  allDepartments: any;
  breadcrum: BreadcrumType[] = [];
  orgName: any;
  credentials: any;
  public href: string = "";


  centers: any[];
  allCenters: any[];
  public userOrg:number;
   //searching
   temp = [];

  constructor(
    private _center:CenterService,
    private activatedRoute: ActivatedRoute,
    private _language: LanguageService,
    private _translate: TranslateService,
    private location: Location,
    private router: Router,
    public _userService:UserService
  ) {
    super();
  }

  ngOnInit() {
  
    this.orgId = this.activatedRoute.snapshot.paramMap.get("orgId");
    this.orgId ? this.getCentersByOrganization(this.orgId) : this.getAllCenters();
    this._center.setOrgId(this.orgId);
    
    this.orgId
      ? (this.title = "List of centers for organization")
      : (this.title = "List of all centers");
      
      this.manageBreadcrum();
      this.setUserOrg();
    }
    
    manageBreadcrum() {
    let customUrl = "/organizations/list";
    this.breadcrum.push(
      {
        label: "Organizations",
        url: customUrl,
      },
      {
        label: "Centers",
      }
    );
  }

  getOrg() {
    let org = this._center.getOrg;

    if (this._translate.store.currentLang === "en") {
      return org.english_name;
    } else if (this._translate.store.currentLang === "ps") {
      return org.pashto_name;
    } else {
      return org.dari_name;
    }
  }

  get totalCount(): string {
    return this.centers
      ? `${this._translate.instant("Total centers")}: ${
          this.centers.length
        }`
      : "";
  }
  getAllCenters() {
    this.isLoading = true;
    this._center.getAll().subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this.centers = [];
          this._center.warningMessage("No center found!", "Not found!");
        } else {
          this.centers = data;
          this.allCenters = data;
          this.temp=data;
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  getCentersByOrganization(id: string) {
    this.isLoading = true;
    this._center.getByOrganization(id).subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this.centers = [];
          this._center.warningMessage("No center found!", "Not found!");
        } else {
          this.centers = data;
          this.allCenters = data;

          console.log("the center array:",this.centers);
          
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }



  deleteConfirmText(id: any) {
    swal
      .fire({
        title: this._translate.instant("Are you sure?"),
        text: this._translate.instant("You won't be able to revert this!"),
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#009da0",
        cancelButtonColor: "#d33",
        confirmButtonText: this._translate.instant("Yes, delete it!"),
        cancelButtonText: this._translate.instant("Cancel"),
      })
      .then((result) => {
        if (result.value) {
          this.deleteCenter(id);
        }
      });
  }
  deleteCenter(id: any) {
    this.isLoading = true;
    this._center.deleteCenter(id).subscribe(
      (res: any) => {
        this._center.successMessage(
          "Center deleted successfully!",
          "Deleted!"
        );
        this.orgId ? this.getAllCenters() : this.getAllCenters();
      },
      (err: any) => {
        this.error = err;
      }
    );
  }

  // search function
  search(event) {
    const val = event.target.value.toLowerCase();
    const temp = this.allCenters.filter(function (d) {  
      let result = (d.dari_name.toLowerCase().indexOf(val) !== -1 || !val) || (d.city.toLowerCase().indexOf(val) !== -1 || !val) || (d.pashto_name.toLowerCase().indexOf(val) !== -1 || !val) || (d.english_name.toLowerCase().indexOf(val) !== -1 || !val) 
      || (d.email.toLowerCase().indexOf(val) !== -1 || !val) || (d.contact_no.toLowerCase().indexOf(val) !== -1 || !val); 
      return result ;
    });
    if(temp.length!==0){
      this.centers = temp;
    }
    this.isLoading = false;
  }

  getCenterName(c) {
    return this._translate.currentLang === "en"
      ? c.english_name
      : this._translate.currentLang === "ps"
      ? c.pashto_name
      : c.dari_name;
  }

 
  exportExcel(){

  }

  editCenter(orgId,centerId,center){
    this._center.setCenter(center);
    this.router.navigate(["/centers", orgId, "edit",centerId]);
  }

  setUserOrg(){
    this.adminOrgId=this._userService.getAdminOrg;
  }

  navigateToAddCenter(){
    this.router.navigate(['centers/',this.adminOrgId,'add']);
  }

}
