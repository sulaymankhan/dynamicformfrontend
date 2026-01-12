import { DepartmentService } from './../../../departments/services/departments.service';
import { Component, OnInit, OnChanges, OnDestroy } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { ActivatedRoute, Router } from "@angular/router";

import { DepartmentServicesService } from "../../services/departmentServices.service";
import * as XLSX from "xlsx";
import { LanguageService } from "app/core";
import { TranslateService } from "@ngx-translate/core";
import swal from "sweetalert2";
import { ColumnMode } from "@swimlane/ngx-datatable";
import { ModalDismissReasons, NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { AddServiceComponent } from "../add/add.component";
import { EditServiceComponent } from "../edit/edit.component";
import { Subscription } from "rxjs";
import { BreadcrumType } from "app/shared/breadcrum/breadcrum.component";
import { ServiceFormsService } from 'app/content/service-forms/services/serviceForms.service';
import { UserService } from 'app/content/users/services/users.service';



@Component({
  selector: "app-list-services",
  templateUrl: "./list.component.html",
  styleUrls: ["./list.component.scss"],
})
export class ListServicesComponent
  extends BaseFormComponent
  implements OnInit, OnDestroy {
  services: any[];
  depId: string;
  ColumnMode = ColumnMode;
  isTableView: boolean = true;
  currentStyles: string[] = [];
  closeResult: string;
  title: string;
  serviceSub: Subscription;
  searchKeyword: string;
  allServices: any;
  breadcrum: BreadcrumType[] = [];
  orgId: any;


   //searching
   temp = [];


  constructor(
    private _departmentService: DepartmentServicesService,
    private _department: DepartmentService,
    private _serviecforms: ServiceFormsService,
    private activatedRoute: ActivatedRoute,
    private _language: LanguageService,
    private _modal: NgbModal,
    private _translate: TranslateService,
    private router: Router,
    public _userService:UserService
  ) {
    super();
    this.serviceSub = _departmentService.changeServiceCrudEmitted$.subscribe(
      (crudType) => {
        this.depId ? this.getServices(this.depId) : this.getAllServices();
      }
    );
  }

  ngOnInit() {
    this.depId = this.activatedRoute.snapshot.paramMap.get("depId");
    this.depId ? this.getServices(this.depId) : this.getAllServices();
    this.depId
      ? (this.title = "List of services for selected department")
      : (this.title = "List of all services");
    this._serviecforms.setDepId(this.depId);

    this.orgId = this._department.orgId;
    this.orgId? this.manageBreadcrum(this.orgId) : this.manageBreadcrum();
    

  }


  manageBreadcrum(orgId: any = '') {
    let customUrl;
    if(orgId){
      customUrl = "/departments/"+orgId+"/list";
    }
    else{
      customUrl = "/departments/list";
    }
    
    console.log(customUrl)
    this.breadcrum.push(
        {
          label: "Departments",
          url: customUrl,
        },
        {
          label: "Services",
      }
    );
  }


  ngOnDestroy() {
    if (this.serviceSub) {
      this.serviceSub.unsubscribe();
    }
  }
  get totalCount(): string {
    return this.services
      ? `${this._translate.instant("Total Services")}: ${this.services.length}`
      : "";
  }
  get tableStyles(): string {
    return (
      (this.isTableView ? "table" : "listview") +
      " " +
      this.currentStyles.join(" ")
    );
  }
  openAddServiceModal() {
    this._departmentService.setDepartmentId(this.depId);
    const modalRef = this._modal.open(AddServiceComponent, { size: "lg", backdrop:"static",keyboard: false });
    modalRef.result.then(
      (result) => {
        this.closeResult = `Closed with: ${result}`;
      },
      (reason) => {}
    );
  }
  openEditServiceModal(ser: any) {
    this._departmentService.setDepartmentId(this.depId);
    const modalRef = this._modal.open(EditServiceComponent, { size: "lg" });
    modalRef.componentInstance.service = ser;
    modalRef.result.then(
      (result) => {
        this.closeResult = `Closed with: ${result}`;
      },
      (reason) => {}
    );
  }
  getAllServices() {
    this.isLoading = true;
    this._departmentService.getAll().subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this._departmentService.warningMessage(
            "No service found!",
            "Not found!"
          );
        } else {
          this.services = data;
          this.allServices = data;
          this.temp=data;
        }
      },
      (err: any) => {}
    );
  }
  getServices(id: string) {
    this.isLoading = true;
    this._departmentService.getByDepartment(id).subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this._departmentService.warningMessage(
            "No service found!",
            "Not found!"
          );
        } else {
          this.services = data;
          this.allServices = data;
        }
      },
      (err: any) => {}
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
          this.deleteService(id);
        }
      });
  }
  deleteService(id: any) {
    this.isLoading = true;
    this._departmentService.deleteService(id).subscribe(
      (res: any) => {
        this._departmentService.successMessage(
          "Service deleted successfully!",
          "Deleted!"
        );
        this.depId ? this.getServices(this.depId) : this.getAllServices();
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
    const temp = this.allServices.filter(function (d) {
      let result = (d.name.toLowerCase().indexOf(val) !== -1 || !val);
      return result;
    });
    if(temp.length!=0){
      this.services = temp;
    }
    this.isLoading = false;
  }

}
