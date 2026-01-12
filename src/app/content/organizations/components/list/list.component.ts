import { Component, OnInit, OnChanges } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { Router } from "@angular/router";

import { OrganizationService } from "../../services/organization.service";
import * as XLSX from "xlsx";
import { LanguageService } from "app/core";
import { TranslateService } from "@ngx-translate/core";
import swal from "sweetalert2";
import { DepartmentService } from '../../../departments/services/departments.service';
import { CredentialsService } from '../../../../core/authentication/credentials.service';
import { UserService } from "app/content/users/services/users.service";
import { ServiceFormsService } from "app/content/service-forms/services/serviceForms.service";

@Component({
  selector: "app-list-organization",
  templateUrl: "./list.component.html",
  styleUrls: ["./list.component.scss"],
})
export class ListOrganizationComponent
  extends BaseFormComponent
  implements OnInit {
  organizations: any[];
  currentLanguage: string;
  _orgName: string;
  cred: any;
  constructor(
    private _organization: OrganizationService,
    private _language: LanguageService,
    private _translate: TranslateService,
    private _department: DepartmentService,
    private router: Router,
    private _credentials: CredentialsService,
    public _userService: UserService,
    private _serviceForms: ServiceFormsService,
  ) {
    super();
    this.currentLanguage = this._translate.store.currentLang;
  }

  ngOnInit() {
    
    this.getOrganizations();
  }
  get totalCount(): string {
    return this.organizations
      ? `${this._translate.instant("Total Organizations")}: ${
          this.organizations.length
        }`
      : "";
  }

  getOrganizations() {
    this.isLoading = true;
    this._organization.getAll().subscribe((data: any) => {
  
      this.isLoading = false;
      if (data.count == 0) {
        this._organization.warningMessage("No organizations found.");
      } else {
          this.organizations = data;
      }
    });
  }

  setOrg(id: string) {
    this._serviceForms._orgId = id;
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
          this.deleteOrganization(id);
        }
      });
  }
  deleteOrganization(id: any) {
    this.isLoading = true;
    this._organization.deleteOrganization(id).subscribe(
      (res: any) => {
        this._organization.successMessage(
          "Organization deleted successfully!",
          "Deleted!"
        );
        this.getOrganizations();
      },
      (err: any) => {
        this.error = err;
      }
    );
  }

  orgName(org){
    this._department.setOrg(org);
    if(this._translate.store.currentLang === "en"){
        this._orgName = org.english_name;
        return  this._orgName;
    }
    else if( this._translate.store.currentLang === "ps"){
        this._orgName = org.pashto_name;
        return  this._orgName;
    }
    else{
        this._orgName = org.dari_name;
        return  this._orgName;
    }
  }


  redirectToCenters(id){
    this.router.navigate(['centers'])
  }


  exportExcel() {
    let count = 1;
    let listTobeExported = [];
    this.organizations.forEach((org) => {
      let obj = {
        [this._translate.instant("Number")]: count,
        [this._translate.instant("ID")]: org.id,
        [this._translate.instant("English")]: org.english_name,
        [this._translate.instant("Pashto")]: org.pashto_name,
        [this._translate.instant("Dari")]: org.dari_name,
        [this._translate.instant("Contact number")]: org.contact_no,
        [this._translate.instant("Email")]: org.email,
        [this._translate.instant("Postal code")]: org.postcode,
        [this._translate.instant("City")]: org.city,
        [this._translate.instant("Created on")]: org.created_at,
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
        this._translate.instant("Name"),
        "",
        "",
        this._translate.instant("Contact"),
        "",
        this._translate.instant("Address"),
        "",
        this._translate.instant("Created on"),
      ],
    });

    /* Write data starting at A2 */
    XLSX.utils.sheet_add_json(ws, orgList, {
      origin: "A2",
    });
    let mergeC1E1 = XLSX.utils.decode_range("C1:E1");
    let mergeF1G1 = XLSX.utils.decode_range("F1:G1");
    let mergeH1I1 = XLSX.utils.decode_range("H1:I1");
    let mergeA1A2 = XLSX.utils.decode_range("A1:A2");
    let mergeB1B2 = XLSX.utils.decode_range("B1:B2");
    let mergeJ1J2 = XLSX.utils.decode_range("J1:J2");
    if (!ws["!merges"]) ws["!merges"] = [];
    ws["!merges"].push(mergeC1E1);
    ws["!merges"].push(mergeF1G1);
    ws["!merges"].push(mergeH1I1);
    ws["!merges"].push(mergeA1A2);
    ws["!merges"].push(mergeB1B2);
    ws["!merges"].push(mergeJ1J2);

    let wscols = [
      { wch: 8 },
      { wch: 8 },
      { wch: 20 },
      { wch: 20 },
      { wch: 20 },
      { wch: 18 },
      { wch: 18 },
      { wch: 12 },
      { wch: 12 },
      { wch: 20 },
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
      `${this._translate.instant("List of Organizations")}.xlsx`
    );
  }
}
