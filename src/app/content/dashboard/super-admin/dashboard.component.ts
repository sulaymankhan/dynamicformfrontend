import { DashboardService } from '../service/dashboard.service';
import { Component, OnInit } from '@angular/core';
import { BaseComponent, LanguageService } from 'app/core';
import { TranslateService } from '@ngx-translate/core';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
pdfMake.vfs = pdfFonts.pdfMake.vfs;

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent extends BaseComponent implements OnInit {

  salesData:any[] = [
    {
      "name": "Saturday",
      "value": 20,
      "extra": {
        "code": "Sat"
      }
    },
    {
      "name": "Sunday",
      "value": 15,
      "extra": {
        "code": "Sun"
      }
    },
    {
      "name": "Monday",
      "value": 18,
      "extra": {
        "code": "Mon"
      }
    },
    {
      "name": "Tuesday",
      "value": 12,
      "extra": {
        "code": "Tue"
      }
    },
    {
      "name": "Wednesday",
      "value": 10,
      "extra": {
        "code": "Wed"
      }
    },
    {
      "name": "Thursday",
      "value": 22,
      "extra": {
        "code": "Thu"
      }
    },
    {
      "name": "Friday",
      "value": 19,
      "extra": {
        "code": "Fri"
      }
    }
  ];
  
  maxValue:any; //max value for graph
  currentLanguage: string;
  completeSystem:any;
  //count variables
  org_count:any;
  dep_count:any;
  ser_count:any;
  form_count:any;
  app_count:any;
  note_count:any;
  proc_count:any;
  finish_count:any;

  //specific arrays
  org_dep:any[];
  form_app:any[];

  //Axis labels for graph
  days:string = "Days";
  submissions:string = "Submissions";

  //PDF functionality arrays
  array_data:any[] = [];
  array_data1:any[] = [];
  dep_org_array_data: any[] = [];
  form_app_data: any[] = [];
  
  
  constructor(
    private _dashboard: DashboardService,
    private _language: LanguageService,
    private _translate: TranslateService
  ) {
    super();
    this.currentLanguage = this._translate.store.currentLang;
  }

  ngOnInit() {
    this.getDashboardDetails();
    this.maxValue = Math.max.apply(Math, this.salesData.map((o) => { return o.value; }));
  }
 
  /**
   * get dashboard details
   */
  getDashboardDetails() {
    this.isLoading = true;
    this._dashboard.getAll().subscribe((data: any) => {
      this.isLoading = false;
      if (data.count == 0) {
        this._dashboard.warningMessage("No Data found.");
      } else {
          this.completeSystem = data;
          this.org_count = data.organization_count;
          this.dep_count = data.department_count;
          this.ser_count = data.service_count;
          this.form_count = data.form_count;
          this.app_count = data.application_count;
          this.note_count = data.note_count;
          this.proc_count = data.process_count;
          this.finish_count = data.finished_applications;
          this.org_dep = data.org_dep;
          this.form_app = data.form_app;

          console.log("The dashboard data: ",data);
          
          
      }
    });
  }

  /**
   * 
   * @param org get organization name according to the selected language
   */
  getOrgName(org){
    return this._translate.currentLang == 'en'? 
          org.english_name: this._translate.currentLang == 'ps'? 
          org.pashto_name:org.dari_name;
  }



/**
 *  PDF generation section starts here
 * @param org_dep  using the array data structure we are actullay generating a pdf file of the dashboard
 * @param form_app 
 */
  prepareDataForPDF(org_dep: any[], form_app: any[]) {
    this.org_dep.map(o => {
      this.dep_org_array_data.push({'deps':o.departments,'users':o.users,'org':o.organization.english_name});
    });

    this.form_app.map((f,index) => {
      this.form_app_data.push({'form_name':f.forms[index].name,'sub_apps':f.applications,'f_apps':f.finished_apps,'uf_apps':f.unfinished_apps});
    });

    // form array data structure
    this.formArray(
      {'org_count':this.org_count},
      {'dep_count':this.dep_count},
      {'ser_count':this.ser_count},
      {'form_count':this.form_count}
    );

    this.formArray1(
      {'app_count':this.app_count},
      {'note_count':this.note_count},
      {'proc_count':this.proc_count},
      {'finish_count':this.finish_count}
    );  
}

  formArray(arg0: { org_count: any; }, arg1: { dep_count: any; }, arg2: { ser_count: any; }, arg3: { form_count: any; }) {
    this.array_data.push(arg0);
    this.array_data.push(arg1);
    this.array_data.push(arg2);
    this.array_data.push(arg3);
  }

  formArray1(arg0: { app_count: any; }, arg1: { note_count: any; }, arg2: { proc_count: any; }, arg3: { finish_count: any; }) {
    this.array_data1.push(arg0);
    this.array_data1.push(arg1);
    this.array_data1.push(arg2);
    this.array_data1.push(arg3);
  }
 

  generatePdf(){
    let documentDefinition = this.getSystemReport();
    pdfMake.createPdf(documentDefinition).open();
   }

  getSystemReport(){
    
      sessionStorage.setItem('system', JSON.stringify(this.completeSystem));
      return {
        content: [
          {
            text: 'SYSTEM REPORT',
            bold: true,
            fontSize: 20,
            alignment: 'center',
            margin: [0, 0, 0, 20]
          },

          {
            text: '______________________________________________________________________________________',
           
          },
      
          {
            text: 'Organization Statistics',
            style: 'header'
          },
          this.getOrgStatistics(this.array_data),

          {
            text: 'Application Statistics',
            style: 'header'
          },
          this.getAppStatistics(this.array_data1),

          {
            text: 'Organizationwise statistics',
            style: 'header'
          },
          this.getOrganizationwiseStat(this.dep_org_array_data),

          {
            text: 'Application statistics',
            style: 'header'
          },
          this.getApplicationStat(this.form_app_data),
        ],
    
          styles: 
          {
            header: {
              fontSize: 16,
              bold: true,
              margin: [0, 20, 0, 10],
              
            },
            name: {
              fontSize: 16,
              bold: true
            },
            tableHeader: {
              bold: true,
            }
          }
      };
    }
  getApplicationStat(form_app_data: any[]) {
    console.log("data to observe",form_app_data);
    
    return {
      table: {
        widths: ['*', '*', '*', '*','*'],
        body: [
          [{
            text: '#',
            style: 'tableHeader'
          },
            {
            text: 'Form Name',
            style: 'tableHeader'
          },
          {
            text: 'Total Applications',
            style: 'tableHeader'
          },
          {
            text: 'Total Finished',
            style: 'tableHeader'
          },
          {
            text: 'UnFinished Applications',
            style: 'tableHeader'
          },
          ],
          form_app_data.map((f,index) => {
            return [index+1,f.form_name, f.sub_apps, f.f_apps, f.uf_apps];
          })
        ]
      }
    };
  }
  getOrganizationwiseStat(org_dep: any[]) {
    
    return {
      table: {
        widths: ['*', '*', '*', '*'],
        body: [
          [{
            text: '#',
            style: 'tableHeader'
          },
          {
            text: 'Organization',
            style: 'tableHeader'
          },
          {
            text: '# Departments',
            style: 'tableHeader'
          },
          {
            text: '# Users',
            style: 'tableHeader'
          },
          ],
          org_dep.map((r,index) => {
            return [index+1, r.org, r.deps, r.users];
          })
        ]
      }
    };
  }
  getAppStatistics(sysInfo1: any[]) {
    return {
      table: {
        widths: ['*', '*', '*', '*'],
        body: [
          [{
            text: 'Total Applications',
            style: 'tableHeader'
          },
          {
            text: 'Total Notes',
            style: 'tableHeader'
          },
          {
            text: 'Total Processes',
            style: 'tableHeader'
          },
          {
            text: 'Finished Applications',
            style: 'tableHeader'
          },
          ],
          sysInfo1.map(r => {
            return [r.app_count, r.note_count, r.proc_count, r.finish_count];
          })
        ]
      }
    };
  }
  
    getOrgStatistics(sysInfo) {   
      return {
        table: {
          widths: ['*', '*', '*', '*'],
          body: [
            [{
              text: 'Total Organizations',
              style: 'tableHeader'
            },
            {
              text: 'Total Departments',
              style: 'tableHeader'
            },
            {
              text: 'Total Services',
              style: 'tableHeader'
            },
            {
              text: 'Total Forms',
              style: 'tableHeader'
            },
            ],
            sysInfo.map(r => {
              return [r.org_count, r.dep_count, r.ser_count, r.form_count];
            })
          ]
        }
      };
    }
  }

