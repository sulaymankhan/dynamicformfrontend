import { Component, OnInit, OnChanges, ViewChild } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { ActivatedRoute, Router } from "@angular/router";

import { DepartmentService } from "../../services/departments.service";
import * as XLSX from "xlsx";
import { LanguageService } from "app/core";
import { TranslateService } from "@ngx-translate/core";
import swal from "sweetalert2";
import { ColumnMode, DatatableComponent } from "@swimlane/ngx-datatable";
import { BreadcrumType } from "app/shared/breadcrum/breadcrum.component";
import { Location } from "../../../../../../node_modules/@angular/common";
import { CredentialsService } from '../../../../core/authentication/credentials.service';
import { UserService } from "app/content/users/services/users.service";

@Component({
  selector: "app-list-department",
  templateUrl: "./list.component.html",
  styleUrls: ["./list.component.scss"]
})
export class ListDepartmentComponent extends BaseFormComponent
  implements OnInit {
  departments: any[];
  orgId: string;
  adminOrgId:string;
  ColumnMode = ColumnMode;
  isTableView: boolean = true;
  currentStyles: string[] = [];
  title: string;
  searchKeyword: string;
  allDepartments: any;
  breadcrum: BreadcrumType[] = [];
  orgName: any;
  credentials: any;

  //searching
  rows = [];
  temp = [];
  @ViewChild(DatatableComponent) table: DatatableComponent;

  constructor(
    private _department: DepartmentService,
    private activatedRoute: ActivatedRoute,
    private _language: LanguageService,
    private _translate: TranslateService,
    private location: Location,
    private _credentials: CredentialsService,
    public _userService: UserService,
    public router:Router
  ) {
    super();
  }

  ngOnInit() {
  
    this.orgId = this.activatedRoute.snapshot.paramMap.get("orgId");
    this.orgId ? this.getDepartments(this.orgId) : this.getAllDepartments();
    this._department.setOrgId(this.orgId);

    this.orgId
      ? (this.title = "List of departments for organization")
      : (this.title = "List of all departments");

    this.manageBreadcrum();
    this.setUserOrg();
  }

  manageBreadcrum() {
    let customUrl = "/organizations/list";
    console.log(customUrl);
    this.breadcrum.push(
      {
        label: "Organizations",
        url: customUrl
      },
      {
        label: "Departments"
      }
    );
  }

  getOrg() {
    let org = this._department.getOrg;

    if (this._translate.store.currentLang === "en") {
      return org.english_name;
    } else if (this._translate.store.currentLang === "ps") {
      return org.pashto_name;
    } else {
      return org.dari_name;
    }
  }

  get totalCount(): string {
    return this.departments
      ? `${this._translate.instant("Total Departments")}: ${
          this.departments.length
        }`
      : "";
  }
  getAllDepartments() {
    this.isLoading = true;
    this._department.getAll().subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this.departments = [];
          this._department.warningMessage("No department found!", "Not found!");
        } else {
          this.departments = data;
          this.allDepartments = data;
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }
  getDepartments(id: string) {
    this.isLoading = true;
    this._department.getByOrganization(id).subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this.departments = [];
          this._department.warningMessage("No department found!", "Not found!");
        } else {
          this.departments = data;
          this.allDepartments = data;
          this.temp = data;
          console.log("Departments data", this.departments);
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
        cancelButtonText: this._translate.instant("Cancel")
      })
      .then(result => {
        if (result.value) {
          this.deleteDepartment(id);
        }
      });
  }
  deleteDepartment(id: any) {
    this.isLoading = true;
    this._department.deleteDepartment(id).subscribe(
      (res: any) => {
        this._department.successMessage(
          "Department deleted successfully!",
          "Deleted!"
        );
        this.orgId ? this.getDepartments(this.orgId) : this.getAllDepartments();
      },
      (err: any) => {
        this.error = err;
      }
    );
  }

  search(event) {
    const val = event.target.value.toLowerCase();
    this.isLoading = true;
    const temp = this.allDepartments.filter(function (d) { 
      let result = (d.dari_name.toLowerCase().indexOf(val) !== -1 || !val) || (d.city.toLowerCase().indexOf(val) !== -1 || !val)
      || (d.pashto_name.toLowerCase().indexOf(val) !== -1 || !val) || (d.english_name.toLowerCase().indexOf(val) !== -1 || !val) 
      || (d.email.toLowerCase().indexOf(val) !== -1 || !val); 
      return result ;
    });
    if(temp.length!==0){
      this.departments = temp;
    }
    this.isLoading = false;
  }

  gtDepName(d) {
    return this._translate.currentLang === "en"
      ? d.english_name
      : this._translate.currentLang === "ps"
      ? d.pashto_name
      : d.dari_name;
  }

  exportExcel() {
    let count = 1;
    let listTobeExported = [];
    this.departments.forEach(dep => {
      let obj = {
        [this._translate.instant("Number")]: count,
        [this._translate.instant("Organization")]: dep.organization_id,
        [this._translate.instant("Department")]: dep.id,
        [this._translate.instant("English")]: dep.english_name,
        [this._translate.instant("Pashto")]: dep.pashto_name,
        [this._translate.instant("Dari")]: dep.dari_name,
        [this._translate.instant("Contact number")]: dep.contact_no,
        [this._translate.instant("Email")]: dep.email,
        [this._translate.instant("Postal code")]: dep.postcode,
        [this._translate.instant("City")]: dep.city,
        [this._translate.instant("Online payment")]:
          dep.accepts_online_payments == 1
            ? this._translate.instant("Yes")
            : this._translate.instant("No"),
        [this._translate.instant("Created on")]: dep.created_at
      };
      count++;
      listTobeExported.push(obj);
    });
    this.export(listTobeExported);
  }

  export(orgList: any) {
    let ws = XLSX.utils.json_to_sheet([], {
      header: [
        this._translate.instant("Number"),
        this._translate.instant("ID"),
        "",
        this._translate.instant("Name"),
        "",
        "",
        this._translate.instant("Contact"),
        "",
        this._translate.instant("Address"),
        "",
        this._translate.instant("Online payment"),
        this._translate.instant("Created on")
      ]
    });

    /* Write data starting at A2 */
    XLSX.utils.sheet_add_json(ws, orgList, {
      origin: "A2"
    });
    let mergeB1C1 = XLSX.utils.decode_range("B1:C1");
    let mergeD1F1 = XLSX.utils.decode_range("D1:F1");
    let mergeG1H1 = XLSX.utils.decode_range("G1:H1");
    let mergeI1J1 = XLSX.utils.decode_range("I1:J1");
    let mergeA1A2 = XLSX.utils.decode_range("A1:A2");
    let mergeK1K2 = XLSX.utils.decode_range("K1:K2");
    let mergeL1L2 = XLSX.utils.decode_range("L1:L2");
    if (!ws["!merges"]) ws["!merges"] = [];
    ws["!merges"].push(mergeB1C1);
    ws["!merges"].push(mergeD1F1);
    ws["!merges"].push(mergeG1H1);
    ws["!merges"].push(mergeI1J1);
    ws["!merges"].push(mergeA1A2);
    ws["!merges"].push(mergeK1K2);
    ws["!merges"].push(mergeL1L2);

    let wscols = [
      { wch: 8 },
      { wch: 12 },
      { wch: 12 },
      { wch: 20 },
      { wch: 20 },
      { wch: 20 },
      { wch: 18 },
      { wch: 18 },
      { wch: 12 },
      { wch: 12 },
      { wch: 12 },
      { wch: 20 }
    ];
    ws["!cols"] = wscols;
    const wb = XLSX.utils.book_new();
    if (!wb.Workbook) wb.Workbook = {};
    if (!wb.Workbook.Views) wb.Workbook.Views = [];
    if (!wb.Workbook.Views[0]) wb.Workbook.Views[0] = {};
    this._translate.currentLang === "en"
      ? (wb.Workbook.Views[0].RTL = false)
      : (wb.Workbook.Views[0].RTL = true);
    XLSX.utils.book_append_sheet(wb, ws, "sheet1");

    XLSX.writeFile(
      wb,
      `${this._translate.instant("List of Departments")}.xlsx`
    );
  }

  setUserOrg(){
    this.adminOrgId=this._userService.getAdminOrg;
  }

  navigateToAddDepartment(){
    this.router.navigate(['departments/',this.adminOrgId,'add']);
  }
}
