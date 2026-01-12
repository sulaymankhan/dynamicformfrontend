import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { EditNoteComponent } from './edit-note/edit-note.component';
import { AddNoteComponent } from './add-note/add-note.component';
import { environment } from 'environments/environment';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { ColumnMode } from "@swimlane/ngx-datatable";
import { ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ServiceFormsService } from 'app/content/service-forms/services/serviceForms.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FormNotesService } from '../../services/form-notes.service';
import swal from "sweetalert2";
import { BreadcrumType } from 'app/shared/breadcrum/breadcrum.component';
import { CredentialsService } from '../../../../core/authentication/credentials.service';
import { filter, finalize } from 'rxjs/operators';
import { ApplicationEventService } from '../application/application-event/application-event.service';
import { UserService } from 'app/content/users/services/users.service';
import { FileUploadModalComponent } from '../field/file-upload-modal/file-upload-modal.component';


@Component({
  selector: 'app-submitted-application',
  templateUrl: './submitted-application.component.html',
  styleUrls: ['./submitted-application.component.scss']
})
export class SubmittedApplicationComponent extends BaseFormComponent
  implements OnInit, OnDestroy {
  ColumnMode = ColumnMode;
  isTableView: boolean = true;
  currentStyles: string[] = [];
  closeResult: string;
  title: string;
  submittedApp: any;
  appId: string;
  fields: any;
  Organization: any;
  Department: any;
  Form: any;
  Service: any;
  tabularValues: any[];
  nonTabularValues: any[];
  multipleSelect: any[];
  singleAttachments: any;
  multipleAttachments: any[];
  processAttachments: any[]=[];
  attachmetnsArray: Array<string> = [];
  applicationTabFlag: boolean = true;
  notesTabFlag: boolean = false;
  notes: any[];
  form_code: any;
  processes: any[];
  applicationEdit = false;
  breadcrum:BreadcrumType[] = [];
  credentials: any;
  links: any[] = [];
  wholeApplication: any;
  statusArray: any[] = [];
  currentStatus: number;
  lastProcess: number;
  events: any[] = [];
  step: number = 0;
  users: any[] = [];
  downloadPdfLink:string="";
  AppProcessLog: any[]=[];
  attachedPdfs:any[]=[];
  constructor(
    private _serviceForms: ServiceFormsService,
    private _eventService: ApplicationEventService,
    private _formNoteService: FormNotesService,
    private activatedRoute: ActivatedRoute,
    private _translate: TranslateService,
    private _modal: NgbModal,
    private _user: UserService,
    private _credential: CredentialsService) {
    super();
  }
  ngOnInit(): void {
    this.appId = this.activatedRoute.snapshot.paramMap.get("appId");
    this.getApplicationByFormId(this.appId);
    this.getNotesByApplicationId(this.appId);
    this.getUsers();
    this.getApplicationProcessLog();

    //retrive credentials for role based filtering of the processes
    // this.credentials = this.getCredentials();

    // retrive formId for navigations
    let formId = this._serviceForms.formId;
    formId?this.manageBreadcrum(formId):this.manageBreadcrum();

    let formCode = this._serviceForms.formCode;
    console.log("formCode",formCode);
    formCode? this.manageLinks(formCode,formId):this.manageLinks();

  }
  getUsers() {
    this.isLoading = true;
    this._user.getAll().subscribe(
      (data: any) => {
        for (let d of data) {
          d.roles = d.roles.map(r => r.name).join(', ')
        }
        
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
  manageLinks(formCode: string = '', formId: string = '') {

    let designURL;
    let designLabel = "Design form";

    let viewFormURL;
    let viewFormLabel = "View Form";

    let listOfFormURL;
    let listOfformLabel = "Form List";

    if(formCode && formId){
      designURL  = "/forms/"+formId+"/design/"+formCode;
      viewFormURL = "/forms/application/"+formCode;
      listOfFormURL = "/forms/list";
    }else{
      designURL  = "/forms/list";
      viewFormURL = "/forms/list";
      listOfFormURL = "/forms/list";
    }

   
    this.links.push(
      {
        url:designURL,
        label: designLabel
      },
      {
        url:viewFormURL,
        label: viewFormLabel
      },
      {
        url:listOfFormURL,
        label: listOfformLabel
      }
    );

  }

// manage Breadcrum links
  manageBreadcrum(formId:any = '') {
    let applicationUrl;
    let label;

    if(!formId){
      applicationUrl = "/forms/list";
      label = "Forms"
    }else{
      applicationUrl = "/forms/applications/"+formId;
      label = "Applications"
    }

    this.breadcrum.push(
        {
          label: label,
          url: applicationUrl,
        },
        {
          label: "Single applications",
      }
    );
  }



//fetch credentials
getCredentials() {
  return this._credential.credentials;
}

  // fetch applications 
  getApplicationByFormId(appId) {
    this.isLoading = true;
    this._serviceForms.getApplicationByFormId(appId).subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this._serviceForms.warningMessage("No form found!", "Not found!");
        } else {
          
          console.log("the data of application: ",data);
          this.submittedApp = data.data;
          this.Organization = data.organization;
          this.Department = data.department;
          this.Form = data.form;
          this.Service = data.service;
          this.downloadPdfLink = environment.serverUrl+"/print/"+data.reference_no;
          this.wholeApplication = data;
          if(this.wholeApplication.status){
            this.currentStatus = this.wholeApplication.status;
            this.step = this.wholeApplication.status;
          }else{
            this.currentStatus = 0;
          }
          

          // Declare methods to filter data based on their input types
          console.log('APPLICATION DATA',this.submittedApp)
          this.tabularValueFilter(this.submittedApp);
          this.singleFileFilter(this.submittedApp);
          this.multipleFileFilter(this.submittedApp);
          this.processAttachemnts(this.submittedApp);
          // this.multipleSelectFilter(this.submittedApp);
          

          //enable application edit link
          if(data.status.options.allow_public_edit){
            this.applicationEdit=true;
          }else{
            this.applicationEdit=false;
          }

          //get processes
          this.form_code = data.form.code;
          this.getProcesses(data._id);
         
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  
  getNotesByApplicationId(appId: string) {
    this.isLoading = true;
    this._formNoteService.getNotesByApplicationId(appId).subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.length == 0) {
          this.notes = [];
        } else {
          this.notes = data;
        }
      },
      (err: any) => {
        console.log(err);
        this.error = err.error.errors;
      }
    );
  }

  //procsses
  public getProcesses(code: any){
    this.isLoading = true;
    this._serviceForms.getProcessesByFormId(code,JSON.parse(localStorage.getItem('lang')).shortForm).subscribe(
      (data: any) => {
        this.isLoading = false;
        console.log("process list",data);
        if (data.length != 0) {
          this.processes = data;
          // this.updateStatusArray(this.currentStatus);
          // let lastP = this.processes[this.processes.length - 1];
          // this.lastProcess = lastP.application_order;
        }else{
          this.processes=[];
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  public updateApplicationProcessStatusConfirm(process:any){
    swal.fire({
        title: this._translate.instant("Are you sure?"),
        text: this._translate.instant("You won't be able to revert this!"),
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#009da0",
        cancelButtonColor: "#d33",
        confirmButtonText: this._translate.instant("Yes, approve it!"),
        cancelButtonText: this._translate.instant("Cancel"),
      })
      .then((result) => {
        if (result.value) {
          this.updateApplicationProcessStatus(process);
        }
      });
  }

  public updateApplicationProcessStatus(process: any) {

    this.isLoading = true;
    this.isSubmitting = true;
    
    this.applicationEdit=false;
    if(process.options.allow_public_edit){
      this.applicationEdit=true;
    }
    
    if (process.options.file_upload_required == true) {
      const modalRef = this._modal.open(FileUploadModalComponent, { size: "lg" });
      modalRef.componentInstance.formValue = this.wholeApplication;
      modalRef.result.then(
        (result) => {
          this.closeResult = `Closed with: "sucess"`;
          this.updateApplicationProcess(this.appId, process.id);
        },
        (reason) => { }
      );
    } else {
      this.updateApplicationProcess(this.appId, process.id);
    }
  }

  public updateApplicationProcess(appId: any, processId: any) {
    this._serviceForms.updateApplicationProcess(appId, processId)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          // if(data.status==200){
            this._serviceForms.successMessage(this._translate.instant("Applications status updated successfull"), this._translate.instant("successfull update"));
          // }
          //enable application editing
          this.getApplicationByFormId(this.appId);
          this.getProcesses(this.appId);
          this.getApplicationProcessLog();
        },

        (error: any) => {
          if(error.status==403){ 
            this._serviceForms.warningMessage(this._translate.instant(this._translate.instant(error.error.message)), this._translate.instant("unauthorized"));
          }
          this.error = error;
        }
      );
  }
  
  getApplicationProcessLog(){
    this._serviceForms.trackApplication(this.appId,JSON.parse(localStorage.getItem('lang')).shortForm)
    .subscribe(
      (data: any) => {
        this.AppProcessLog=data;
        console.log("application log details ",this.AppProcessLog);
      },
      (error: any) => {
        this.error = error;
      }
    );
  }



  // functions defination section
  tabularValueFilter(submittedApp: any) {
    this.tabularValues = submittedApp.filter((v) => {
  
        if (v.type == 'shamsiDateBox' && v.value!=null) {
          //if no value was given
          if (v.value == null) {
            let finalDate = '0000' + '-' + '00' + '-' + '00';
            v['value'] = finalDate;
            return v;
          }
          else {
            // extract information from date object
            let dateValue = v.value;
            let finalDate = dateValue.year + '-' + dateValue.month + '-' + dateValue.day;
            v['value'] = finalDate;
            return v;
          }
        }

        // selectBox
        if (v.type == 'selectBox' && v.value!=null) {
          let val;
          let singleSelect = v.options.filter((s) => {
            if (this._translate.currentLang == 'en') {
              val = s.label_en;
            }
            else if (this._translate.currentLang == 'fa') {
              val = s.label_fa;
            } else {
              val = s.label_ps;
            }
          });
          v['value'] = val;
          return v;
        }

        //radioBox 
        if(v.type=='radioBox' && v.value!=null){
          let val;
          let singleSelect = v.options.filter((s) => {
            if (this._translate.currentLang == 'en') {
              val = s.label_en;
            }
            else if (this._translate.currentLang == 'fa') {
              val = s.label_fa;
            } else {
              val = s.label_ps;
            }
          });
          v['value'] = val;
          return v;
        }

        //radioButton 
        if(v.type=='radioButton' && v.value!=null ){
          let val;
          let singleSelect = v.options.filter((s) => {
            if (this._translate.currentLang == 'en') {
              val = s.label_en;
            }
            else if (this._translate.currentLang == 'fa') {
              val = s.label_fa;
            } else {
              val = s.label_ps;
            }
          });
          v['value'] = val;
          return v;
        }

        //afgProvincesAutoCompleteSelectBox
        if(v.type=='afgProvincesAutoCompleteSelectBox'){
          let val;
          val=v.value.country +"/"+v.value.province +"/"+v.value.district;
          v['value'] = val;
          return v;
        }

         //afgProvincesAutoCompleteSelectBox
         if(v.type=='center'){
          // let val;
          // val=v.value.center_id +"/"+v.value.center_name;
          // v['value'] = val;
          return v;
        }
        
        //checkBox
         if(v.type=='checkBox' && v.value!=null ){
          let val='';
          let spacer = '';
           v.options.filter((s, index) => {
             if (index != v.options.length - 1) {
               spacer = ',';
             }
             if (s.value == v.value[s.value] && v.value[s.value] == true) {

               if (this._translate.currentLang == 'en') {
                 val += s.label_en + spacer;
               }
               if (this._translate.currentLang == 'fa') {
                 val += s.label_fa + spacer;
               }
             }
             val += s.label_ps + spacer;
           });

          v['value'] = val;
          return v;
        }

        //selectMultipleBox
        if(v.type=='selectMultipleBox'){
          let val=[];
           v.options.filter((s) => {
             if (v.value !== null) {
               if (v.value.includes(s.value) && !val.includes(s.value)) {

                 if (this._translate.currentLang == 'en') {
                   val.push(s.label_en);
                 }
                 if (this._translate.currentLang == 'fa') {
                   val.push(s.label_fa);
                 }
                 if (this._translate.currentLang == 'ps') {
                   val.push(s.label_ps);
                 }
               }
             }
           });

          v['value'] = val;
          return v;
        }

        else if(v.type!='multipleFileUpload' && v.type !="singleFileUpload" && v.type !="imageCropper") {
          //if no value exist
          if (v.value == null) {
            v['value'] = 'NA';
            return v;
          }
          return v;
        }
      
    });
  }

  // check for multiple file uploads

  multipleFileFilter(submittedApp: any) {
    this.multipleAttachments = submittedApp.filter((v) => {
      if (v.type == "multipleFileUpload" && v.value!=null) {
        return v;
      }
    });

    //make array of all files for image-viewer
    this.allAttachmentsFilter(this.multipleAttachments, "multiple");
  }

  // check for single file uploads
  singleFileFilter(submittedApp: any) {
    this.singleAttachments = submittedApp.filter((v) => {
      if (v.type == 'singleFileUpload' && v.value!=null) {
        return v;
      }
    });
    //make array of all files for image-viewer
    this.allAttachmentsFilter(this.singleAttachments, "single");
  }
  

  //make array of attached files for image-viewer
  processAttachemnts(submittedApp :any){
    this.processAttachments = submittedApp.filter((v) => {
      if (v.name == "processAttachments") {
        v.value.forEach((element) => {
        this.attachmetnsArray.push(this.imageEndpointUrl + element);
        });
      }
    });
    
  }

  // combine all the attachments in single array
  allAttachmentsFilter(attachments: any, type: any) {
    this.attachedPdfs=[];
    for (let i = 0; i < attachments.length; i++) {
      if (type == 'multiple') {
        for (let j = 0; j < attachments[i].value.length; j++) {
          if(!this.isPdf(this.imageEndpointUrl+attachments[i].value[j]))
          {
             this.attachmetnsArray.push(this.imageEndpointUrl+attachments[i].value[j]);
          }else{
            console.log("test attachment",attachments);
            this.attachedPdfs.push(this.imageEndpointUrl+attachments[i].value[j]);
          }
      }
      }
      else {

        if (attachments[i].value != null) {
          if(!this.isPdf(this.imageEndpointUrl+attachments[i].value)){
            this.attachmetnsArray.push(this.imageEndpointUrl+attachments[i].value);
          }else{
              this.attachedPdfs.push(this.imageEndpointUrl+attachments[i].value);
          }
         
        }
      }
    }

    console.log("pdf attachments",this.attachedPdfs);
  }

  // check for multiple select type of data

  multipleSelectFilter(submittedApp: any) {
    this.multipleSelect = submittedApp.filter((v) => {
      if (v.type == 'selectMultipleBox') {
        return v;
      }
    }); 
  }

  /**
   * 
   * @param value the label related to the select items
   */

  getValueLabels(field,optionValue){
      let label;
      let multiples = field.options.filter((m) => {
            if(m.value == optionValue){
              if (this._translate.currentLang == 'en') {
                label = m.label_en;
              }
              else if (this._translate.currentLang == 'fa') {
                label = m.label_fa;
              } else {
                label = m.label_ps;
              }
            }
           
      });
      return label;
  }

  // return filed names according to the language
  getFieldName(value) {
    if (this._translate.currentLang == 'en') {
      return value.label_en;
    }
    else if (this._translate.currentLang == 'fa') {
      return value.label_fa;
    } else {
      return value.label_ps;
    }
  }


  // get styles for preloader

  get tableStyles(): string {
    return (
      (this.isTableView ? "table" : "listview") +
      " " +
      this.currentStyles.join(" ")
    );
  }

  // get endpoint of the url for images to display

  public get imageEndpointUrl() {
    return `${environment.serverUrl}/files/viewFile?path=`;
  }




// switch between tabs (applications details & note section)
  
  showHideApplication() {
    this.notesTabFlag = false;
    this.applicationTabFlag = true;
  }
  
  showHideNotes() {
    this.notesTabFlag = true;
    this.applicationTabFlag = false;
}

  
  // create note model function

  openAddFormModal() {
    this._formNoteService.setAppId(this.appId);
    const modalRef = this._modal.open(AddNoteComponent, { size: "lg" });
    modalRef.result.then(
      (result) => {
        this.closeResult = `Closed with: ${result}`;
        this.getNotesByApplicationId(this.appId);
      },
      (reason) => {}
    );
  }

  //open form edit modal
  openEditFormModal() {
    this._formNoteService.setAppId(this.appId);
    const modalRef = this._modal.open(AddNoteComponent, { size: "lg" });
    modalRef.result.then(
      (result) => {
        this.closeResult = `Closed with: ${result}`;
        this.getNotesByApplicationId(this.appId);
      },
      (reason) => {}
    );
  }


  // create note edit model

  openNoteEditModel(note: any) {

    this._formNoteService.setAppId(this.appId);
    let modalRef = this._modal.open(EditNoteComponent, { size: "lg" });
    modalRef.componentInstance.form = note;
    modalRef.result.then(
      (result) => {
        this.closeResult = `Closed with: ${result}`;
        this.getNotesByApplicationId(this.appId); 
      },
      (reason) => {}
    );
    
  }

  // delete note function

  deleteNote(id: any) {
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
        this.deleteNoteAfterConfirmation(id);
      }
    });
  }
  deleteNoteAfterConfirmation(id: any) {
    this.isLoading = true;
    this._formNoteService.deleteNote(id).subscribe(
      (res: any) => {
        this._formNoteService.successMessage(
          "note deleted successfully!",
          "Deleted!"
        );

        if (this.appId) {
          this.getNotesByApplicationId(this.appId)
        }
        else {
          this.notesTabFlag = false;
        }
      },
      (err: any) => {
        this.error = err;
      }
    );
  }

  //handle all the actions in the process
  actionhandler(p,action:any = null){
    //PREPARE THE LOG OBJECT
    this.wholeApplication['lang'] = this._translate.currentLang;
    this.wholeApplication['status'] = p.application_order;
    this.wholeApplication['p_id'] = p.id;
    this.wholeApplication['action'] = action;
    
    //WHERE TO JUMP
    let action_process;
  
    action_process = this.processes.filter((process) => {
      if(process.english_name == action){
          return process;
      }
    });

    //NEXT STE
    if(action_process){
      this.step = this.processes.indexOf(action_process[0]);
      this.currentStatus = action_process[0].application_order;
    }else{
      this.step++;
    }
    
    //identify the last process
    if(this.currentStatus == this.lastProcess){
      this.wholeApplication['finished'] = 1;    
    }

    this.isLoading = true;
    this.isSubmitting = true;
    this._serviceForms
      .changeStatus(this.wholeApplication)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          
          let message:any;
          message=[" حالت پروسه به موفقانه تصحیح گردید","تصحیح "]
          if( JSON.parse( localStorage.getItem('lang')).shortForm=='ps'){
            message=["د خدمات پروسه په بریالیتوب پایته ورسیدل","تصحیح "]
          }
          this._formNoteService.successMessage(message);
          this.updateStatusArray(this.currentStatus);
        },
        (error: any) => {
          this.error = error;
        }
      );
  }
  getUserName(id){
    if(id == 1){
        return 'Super Admin'
    }
      let userName;
      let users = this.users.filter((u) => {
        if(u.id == id){
          return u;
        }
      });
      userName = users[0].name;
      return userName;
  }

  updateStatusArray(status: number) {
    let tempArray = this.processes.filter((p)=>{
        if(p.id == status){
            return p;
        }
    });
    this.statusArray = tempArray;
  }
  
  getProcessName(p){
    if(this._translate.currentLang == 'en'){
        return p.english_name;
    }else if(this._translate.currentLang =='ps'){
      return p.pashto_name;
    }else{
      return p.dari_name;
    }
  }
  ngOnDestroy(): void {

  }

  isPdf(link){
    return link.indexOf(".pdf") !=-1;
  }

}
