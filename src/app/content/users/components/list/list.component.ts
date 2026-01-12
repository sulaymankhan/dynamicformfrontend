import { Component, OnInit, OnChanges } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { ActivatedRoute, Router } from "@angular/router";
import * as XLSX from "xlsx";
import { LanguageService } from "app/core";
import { TranslateService } from "@ngx-translate/core";
import swal from "sweetalert2";
import { ColumnMode } from "@swimlane/ngx-datatable";
import { UserService } from '../../services/users.service';
import { debounce } from 'lodash';


@Component({
  selector: "app-list-user",
  templateUrl: "./list.component.html",
  styleUrls: ["./list.component.scss"],
})
export class ListUserComponent
  extends BaseFormComponent
  implements OnInit {
  users: any[];
  userId: string;
  ColumnMode = ColumnMode;
  isTableView: boolean = true;
  currentStyles: string[] = [];
  rows = new Array<any>();
  title: string;
  searchKeyword: string;
  allUsers: any;
  constructor(
    private _user: UserService,
    private activatedRoute: ActivatedRoute,
    private _language: LanguageService,
    private _translate: TranslateService,
    private router: Router,
    public _userService:UserService
  ) {
    super();
    this.searchByQuery = debounce(this.searchByQuery, 1000)
  }

  ngOnInit() {
    // this.orgId = this.activatedRoute.snapshot.paramMap.get("orgId");
    this.userId ? this.getUsers(this.userId) : this.getAllUsers();
    this.userId
      ? (this.title = "List of users for selected organization")
      : (this.title = "List of all users");
  }
  get totalCount(): string {
    return this.users
      ? `${this._translate.instant("Total Users")}: ${this.users.length
      }`
      : "";
  }
  getAllUsers() {
    this.isLoading = true;
    this._user.getAll().subscribe(
      (data: any) => {
        // console.log("user", data);
        for (let d of data) {
          d.roles = d.roles.map(r => r.name).join(', ')
        }
        this.rows = data;
        this.isLoading = false;
        if (data.length == 0) {
          this._user.warningMessage("No user found!", "Not found!");
        } else {
          this.users = data;
          this.allUsers = data;

          console.log("Users",this.users);
          
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }
  getUsers(id: string) {
    this.isLoading = true;
    this._user.getById(id).subscribe(
      (data: any) => {
        // console.log(data);
        this.isLoading = false;
        if (data.length == 0) {
          this._user.warningMessage("No user found!", "Not found!");
        } else {
          this.users = data;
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
          this.deleteUser(id);
        }
      });
  }
  deleteUser(id: any) {
    this.isLoading = true;
    this._user.deleteUser(id).subscribe(
      (res: any) => {
        this._user.successMessage(
          "User deleted successfully!",
          "Deleted!"
        );
        this.userId ? this.getUsers(this.userId) : this.getAllUsers();
      },
      (err: any) => {
        this.error = err;
      }
    );
  }


  // // search function
  // search(keyword) {
  //     this.users = this.allUsers.filter((u) => {
  //       return u.name.toLowerCase().match(keyword.toLowerCase());
  //     });
  // }

  // server side search
  searchByQuery(keyword) {
    const now: Date = new Date();
    console.log("Function called",now);
    this.isLoading = true;
    this._user.searchByQuery(keyword).subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this.users = [];
          this._user.warningMessage("No form found!", "Not found!");
        } else {
          this.users = data;
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  exportExcel() {
    let count = 1;
    let listTobeExported = [];
    this.users.forEach((user) => {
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
}
