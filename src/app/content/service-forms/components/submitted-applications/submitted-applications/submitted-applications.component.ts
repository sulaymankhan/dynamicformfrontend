
import { Component, OnInit, OnChanges, OnDestroy } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { ColumnMode } from "@swimlane/ngx-datatable";
import { ActivatedRoute, Router } from '@angular/router';
import { LanguageService } from 'app/core';
import { TranslateService } from '@ngx-translate/core';
import { ServiceFormsService } from 'app/content/service-forms/services/serviceForms.service';
import swal from "sweetalert2";
import { debounce } from 'lodash';
import { BreadcrumType } from '../../../../../shared/breadcrum/breadcrum.component';


@Component({
  selector: 'app-submitted-applications',
  templateUrl: './submitted-applications.component.html',
  styleUrls: ['./submitted-applications.component.scss']
})
export class SubmittedApplicationsComponent extends BaseFormComponent
implements OnInit, OnDestroy {

ColumnMode = ColumnMode;
isTableView: boolean = true;
currentStyles: string[] = [];
closeResult: string;
title: string;
submittedforms: any = {columnNames:[],rows:[]};
formId: string;
  fields: any;
  tabularValues: any;
  colArr: any = [1,2,3,4];
  tabularNames: any;
  columnNames: Array<{name:string,label:any}> = [];
  app_id: any;
  reference_no: any;
  allSubmittedForms: any;
  breadcrum: BreadcrumType[] = [];
  links: any[] = [];

  constructor(
    private _serviceForms: ServiceFormsService,
    private activatedRoute: ActivatedRoute,
    private _translate: TranslateService,
    ) { 
    super();
    this.searchByQuery = debounce(this.searchByQuery, 1000)
  }
  ngOnInit(): void {
    this.formId = this.activatedRoute.snapshot.paramMap.get("formId");
     this.setApplicationsByFormId(this.formId);

    this._serviceForms.setFormId(this.formId);
    let serId = this._serviceForms.serviceId;
    serId?this.manageBreadcrum(serId):this.manageBreadcrum();

    let formCode = this._serviceForms.formCode;
    formCode? this.manageLinks(formCode,this.formId, serId):this.manageLinks();

    console.log("service ID, formCode, FormId",serId,formCode,this.formId);
    
  
  }

  manageLinks(formCode: string = '', formId: string = '',serId: string = '') {

    let designURL;
    let designLabel = "Design form";

    let viewFormURL;
    let viewFormLabel = "View Form";

    let serviceURL;
    let serviceLabel = "Service List";

    if(formCode && formId){
      designURL  = "/forms/"+formId+"/design/"+formCode;
      viewFormURL = "/public/forms/formsubmit/"+formCode;;
      serviceURL  = "/services/list";
     
    }else{
      designURL  = "/forms/list";
      viewFormURL = "/forms/list";
      serviceURL  = "/services/list";
      
    }

   
    this.links.push(
      {
        url:designURL,
        label: designLabel
      },
      {
        url:viewFormURL,
        label: viewFormLabel,
        target:true
      },
      {
        url:serviceURL,
        label: serviceLabel
      },
      // {
      //   label: formListLabel,
      //   url: formListURL,
      // },
      // {
      //   label:"Home",
      //   url: "/organizations/list"
      // }
    );

  }


  manageBreadcrum(serId:any = '') {
    let customUrl;
    if(!serId){
      customUrl = "/forms/list";
    }else{
      customUrl = "/forms/"+serId+"/list";
    }
    console.log(customUrl)
    this.breadcrum.push(
        {
          label: "Form list",
          url: customUrl,
        },
        {
          label: "Submitted applications",
      }
    );
  }


  setApplicationsByFormId(formId) {
    this.isLoading = true;
    this._serviceForms.getApplicationsByFormId(formId).subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.data.length == 0) {
          this._serviceForms.warningMessage("No form found!", "Not found!");
        } else {
          this.setColumnNames(data.data);
          this.submittedforms = this.formatData(data.data);
          // for search purpose
          this.allSubmittedForms = this.submittedforms;
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }


    // server side search
    searchByQuery(keyword) {
 
      this.isLoading = true;
      this._serviceForms.searchByQueryApp(keyword,this.formId).subscribe(
        (data: any) => {
          this.isLoading = false;
          if (data.data.length == 0) {
            this.submittedforms = [];
            this._serviceForms.warningMessage("No form found!", "Not found!");
          } else {
            this.columnNames = [];
            this.setColumnNames(data.data);
            this.submittedforms = this.formatData(data.data);
            // this.allSubmittedForms = data;
          }
        },
        (err: any) => {
          console.log(err);
        }
      );
    }


  private formatData(data) {
    let result = {columnNames:[],rows:[]};
    let columnNames = Object.assign([], this.columnNames);

    columnNames.push({
      label: 'Reference No',
      name:''
    });
    columnNames.push({
      label: 'Created On',
      name:''
    });
 
    result.columnNames = columnNames;
    result.rows = [];

    for (let row of data) {
      let formattedRow = [];
      for (let c of this.columnNames) {;
        formattedRow.push(this.getColumnValue(row, c.name));
      }
      formattedRow.push(row.reference_no );
      formattedRow.push(row.created_at);
      formattedRow.push(row._id);
      result.rows.push(formattedRow);
    } 
    this.columnNames = columnNames;
    return result;
  }



  getColumnValue(row, fieldName: any) {
    if (!row) {
      return '';
    }
    if (row.hasOwnProperty('data') == false) {
      return '';
    }
    let field = row.data.filter((f) => f.name == fieldName);
    if (field.length > 0) {
      if(field[0].type === 'shamsiDateBox'){
        let val = field[0].value.year + '-' + field[0].value.month + '-' + field[0].value.day;
        field[0]['value'] = val;  
        return field[0].value;
      }

      if(field[0].type === 'instruction'){
        let val = 'NA';
        field[0]['value'] = val;  
        return field[0].value;
      }

      if(field[0].type === 'multipleFileUpload'){

        let val;
        for(let i=0;i<field[0].value.length;i++){
            val = field[0].value[i];
        }
        field[0]['value'] = val;  
        return field[0].value;


      }
      
      return field[0].value;
      
    }
    return '';
  }
  

  get totalCount(): string {
    return this.submittedforms
      ? `${this._translate.instant("Total Applications")}: ${this.submittedforms.rows.length}`
      : "";
  }
  get tableStyles(): string {
    return (
      (this.isTableView ? "table" : "listview") +
      " " +
      this.currentStyles.join(" ")
    );
  }
  ngOnDestroy(): void {
  
  }
  
  setColumnNames(data) {
    let count = 0;
    for (let row of data[0].data) {
      if (count < 4) {
        this.columnNames.push({ name: row.name, label: this.getFieldName(row) });
      }
     
      count++;
    }
      
    
  }

  getFieldName(row: any): any {
    if (this._translate.currentLang == 'en') {
      return row.label_en;
    }
    else if (this._translate.currentLang == 'fa') {
      return row.label_fa;
    } else {
      return row.label_ps;
    }
    
  }



  setColumnValue(val, i) {
    let len = val.length;
    if (i == len-2) {
      this.app_id = val[i+1];
      return val[i];
    }
    else {
      return val[i];
    }
  }

  deleteConfirmText(id) {
    swal
    .fire({
      // title: this._translate.instant("Are you sure?"),
      // text: this._translate.instant("You won't be able to revert this!"),
      title: "Sorry you cant delete it",
      text: ":) :) :) :)",
      type: "warning",
      showCancelButton: true,
      // confirmButtonColor: "#009da0",
      cancelButtonColor: "#d33",
      // confirmButtonText: this._translate.instant("Yes, delete it!"),
      cancelButtonText: this._translate.instant("Cancel"),
    })
      .then((result) => { });
  }


  //  // search function
  //  search(reference_no) {
  //   this.submittedforms = this.allSubmittedForms.rows.filter((app) => {
  //     return app.rows.reference_no.match(reference_no);
  //   });
  // }

  
  // // server side search
  // searchByQuery(keyword) {
 
  //   this.isLoading = true;
  //   this._serviceForms.searchByQueryApp(keyword,this.formId).subscribe(
  //     (data: any) => {
  //       this.isLoading = false;
  //       if (data.length == 0) {
  //         this.submittedforms = [];
  //         this._serviceForms.warningMessage("No form found!", "Not found!");
  //       } else {
  //         this.setColumnNames(data.data);
  //         this.submittedforms = this.formatData(data.data);
  //         // this.allSubmittedForms = data;
  //       }
  //     },
  //     (err: any) => {
  //       console.log(err);
  //     }
  //   );
  // }
  
 


}
