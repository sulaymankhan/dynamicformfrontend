import { Component, OnInit } from '@angular/core';
import { BaseFormComponent } from "app/core/base/base-form-component";
import { ActivatedRoute, Router } from "@angular/router";
import * as XLSX from "xlsx";
import { LanguageService } from "app/core";
import { TranslateService } from "@ngx-translate/core";
import swal from "sweetalert2";
import { ColumnMode } from "@swimlane/ngx-datatable";
import { debounce } from 'lodash';
import { UserService } from 'app/content/users/services/users.service';
import { RolesService } from '../../services/roles.service';


@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})

export class ListComponent
  extends BaseFormComponent
  implements OnInit {
  roles: any[];
  roleId: string;
  ColumnMode = ColumnMode;
  isTableView: boolean = true;
  currentStyles: string[] = [];
  title: string;
  searchKeyword: string;
  allRoles: any;

   //searching
   temp = [];
  constructor(
    private _role: RolesService,
    public _userService: UserService,
    private activatedRoute: ActivatedRoute,
    private _language: LanguageService,
    private _translate: TranslateService,
    private router: Router,
  ) {
    super();
    // this.searchByQuery = debounce(this.searchByQuery, 1000)
    this.getAllRoles();
  }

  ngOnInit() {
   
  }

  //get total available roles
  get totalCount(): string {
    return this.roles
      ? `${this._translate.instant("Total Roles")}: ${this.roles.length
      }`
      : "";
  }

  //get all roles
  getAllRoles() {
    this.isLoading = true;
    this._role.getAll().subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this._role.warningMessage("No role found!", "Not found!");
        } else {
          this.roles = data;
          this.allRoles = data;
          this.temp=data;
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  //get a roles
  getRoles(id: string) {
    this.isLoading = true;
    this._role.getById(id).subscribe(
      (data: any) => {
        // console.log(data);
        this.isLoading = false;
        if (data.length == 0) {
          this._role.warningMessage("No Role found!", "Not found!");
        } else {
          this.roles = data;
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  //role deleting confirmation message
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
          this.deleteRole(id);
        }
      });
  }

  //delete a role
  deleteRole(id: any) {
    this.isLoading = true;
    this._role.deleteRole(id).subscribe(
      (res: any) => {
        this._role.successMessage(
          "Role deleted successfully!",
          "Deleted!"
        );
        this.router.navigate(["./roles/list"]);
      },
      (err: any) => {
        this.error = err;
      }
    );
  }

  search(event) {
    console.log("roles",this.roles)
    const val = event.target.value.toLowerCase();
    this.isLoading = true;
    const temp = this.allRoles.filter(function (d) { 
      let result = (d.name.toLowerCase().indexOf(val) !== -1 || !val) ||
      (d.organization.dari_name.toLowerCase().indexOf(val) !== -1 || !val)||
      (d.organization.english_name.toLowerCase().indexOf(val) !== -1 || !val)||
      (d.organization.pashto_name.toLowerCase().indexOf(val) !== -1 || !val)
      ; 
      return result ;
    });
    if(temp.length!==0){
      this.roles = temp;
    }
    this.isLoading = false;
  }
  //export list of roles a excel file
  exportExcel() {
    let count = 1;
    let listTobeExported = [];
    this.roles.forEach((user) => {
      let obj = {
        [this._translate.instant("Number")]: count,
        [this._translate.instant("Organization")]: user.organization_id,
        [this._translate.instant("username")]: user.username,
        [this._translate.instant("Name")]: user.name,
        [this._translate.instant("Email")]: user.email,
        [this._translate.instant("Role")]: user.role,
        [this._translate.instant("Password")]: user.password,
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
        this._translate.instant("Email"),
        "",
        this._translate.instant("Organization"),
        "",
        this._translate.instant("Role"),
        this._translate.instant("Username"),
      ],
    });

    /* Write data starting at A2 */
    XLSX.utils.sheet_add_json(ws, orgList, {
      origin: "A2",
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
      `${this._translate.instant("List of Users")}.xlsx`
    );
  }

  //edit role navigate
  editRole(rId){
    this.router.navigate(["./roles/edit",rId]);
  }

  //

}
