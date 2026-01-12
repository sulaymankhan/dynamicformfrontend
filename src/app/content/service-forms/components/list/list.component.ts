import { BreadcrumType } from 'app/shared/breadcrum/breadcrum.component';
import { Component, OnInit, OnChanges, OnDestroy } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { ActivatedRoute, Router } from "@angular/router";

import { ServiceFormsService } from "../../services/serviceForms.service";
import * as XLSX from "xlsx";
import { LanguageService } from "app/core";
import { TranslateService } from "@ngx-translate/core";
import swal from "sweetalert2";
import { ColumnMode } from "@swimlane/ngx-datatable";
import { ModalDismissReasons, NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { AddFormComponent } from "../add/add.component";
import { EditFormComponent } from "../edit/edit.component";
import { Subscription } from "rxjs";
import { BreadcrumComponent } from '../../../../shared/breadcrum/breadcrum.component';
import { UserService } from 'app/content/users/services/users.service';

@Component({
  selector: "app-list-form",
  templateUrl: "./list.component.html",
  styleUrls: ["./list.component.scss"],
})
export class ListFormComponent
  extends BaseFormComponent
  implements OnInit, OnDestroy {
  forms: any[];
  serId: string;
  ColumnMode = ColumnMode;
  isTableView: boolean = true;
  currentStyles: string[] = [];
  closeResult: string;
  title: string;
  formSub: Subscription;
  searchKeyword: string;
  allForms: any;
  breadcrum: BreadcrumType[] = [];
  depId: string;

   //searching
   temp = [];


  constructor(
    private _serviceForms: ServiceFormsService,
    private activatedRoute: ActivatedRoute,
    private _language: LanguageService,
    private _modal: NgbModal,
    private _translate: TranslateService,
    private router: Router,
    public _userService:UserService
  ) {
    super();
    this.formSub = _serviceForms.changeFormCrudEmitted$.subscribe(
      (crudType) => {
        this.serId ? this.getForms(this.serId) : this.getAllForms();
      }
    );
  }

  ngOnInit() {
    this.serId = this.activatedRoute.snapshot.paramMap.get("serId");
    this.serId ? this.getForms(this.serId) : this.getAllForms();
    this.serId
      ? (this.title = "List of forms")
      : (this.title = "List of all forms");
      
      this._serviceForms.setServiceId(this.serId);

      this.depId = this._serviceForms.depId;
      this.depId? this.manageBreadcrum(this.depId): this.manageBreadcrum();
  }



  manageBreadcrum(depId: any = '') {
    let customUrl;
    if(!depId){
      customUrl = "/services/list";
    }
    else{
      customUrl = "/services/"+depId+"/list";
    }
    console.log(customUrl)
    this.breadcrum.push(
        {
          label: "Services",
          url: customUrl,
        },
        {
          label: "Forms",
      }
    );
  }


  ngOnDestroy() {
    if (this.formSub) {
      this.formSub.unsubscribe();
    }
  }
  get totalCount(): string {
    return this.forms
      ? `${this._translate.instant("Total forms")}: ${this.forms.length}`
      : "";
  }
  get tableStyles(): string {
    return (
      (this.isTableView ? "table" : "listview") +
      " " +
      this.currentStyles.join(" ")
    );
  }
  openAddFormModal() {
    this._serviceForms.setServiceId(this.serId);
    const modalRef = this._modal.open(AddFormComponent, { size: "lg",backdrop:'static',keyboard:false });
    modalRef.result.then(
      (result) => {
        this.closeResult = `Closed with: ${result}`;
      },
      (reason) => {}
    );
  }

  openEditFormModal(form: any) {
    console.log("the form data: ",form);
    
    this._serviceForms.setServiceId(this.serId);
    const modalRef = this._modal.open(EditFormComponent, { size: "lg",backdrop:'static',keyboard:false });
    modalRef.componentInstance.form = form;
    modalRef.result.then(
      (result) => {
        this.closeResult = `Closed with: ${result}`;
      },
      (reason) => {}
    );
  }

  getAllForms() {
    this.isLoading = true;
    this._serviceForms.getAll().subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this._serviceForms.warningMessage("No form found!", "Not found!");
        } else {
          this.forms = data;
          
        /* making a replica of the all forms for searching functionality */
          this.allForms = data;
          this.temp = data;

        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }
  getForms(id: string) {
    this.isLoading = true;
    this._serviceForms.getByService(id).subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this._serviceForms.warningMessage("No form found!", "Not found!");
        } else {
          this.forms = data;

             /* making a replica of the all forms for searching functionality */
          this.allForms = data;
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
          this.deleteForm(id);
        }
      });
  }
  deleteForm(id: any) {
    this.isLoading = true;
    this._serviceForms.deleteForm(id).subscribe(
      (res: any) => {
        this._serviceForms.successMessage(
          "Form deleted successfully!",
          "Deleted!"
        );
        this.serId ? this.getForms(this.serId) : this.getAllForms();
      },
      (err: any) => {
        this.error = err;
      }
    );
  }

  // search function
  search(event) {
    const val = event.target.value.toLowerCase();
    this.isLoading = true;  
    const temp = this.allForms.filter(function (d) {  
      let result = (d.dari_name.toLowerCase().indexOf(val) !== -1 || !val) || (d.pashto_name.toLowerCase().indexOf(val) !== -1 || !val) || (d.english_name.toLowerCase().indexOf(val) !== -1 || !val); 
      return result ;
    });
    if(temp.length==0){
      // this._translate.currentLang === "en"
      // ? alert("The searched department was not found")
      // : this._translate.currentLang === "ps"
      // ? alert("د لټون شوې څانګه ونه موندل شوه")
      // :alert("دیپارتمنت جستجو شده پیدا نشد");
    }else{
      // update the rows
      this.forms = temp;
    }
    this.isLoading = false;
  }


  setFormCode(code,formId){
      this._serviceForms.setFormCode(code);
      this._serviceForms.setFormId(formId);
  }

}
