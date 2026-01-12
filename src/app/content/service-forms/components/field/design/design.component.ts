import { BreadcrumType } from 'app/shared/breadcrum/breadcrum.component';

import { Component, OnInit, ViewChild,Output, EventEmitter} from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { ActivatedRoute, RouterModule,  } from "@angular/router";
import { ServiceFormsService } from "../../../services/serviceForms.service";
import { Subscription } from "rxjs";
import { TranslateService } from "@ngx-translate/core";
import swal from "sweetalert2";
import { ColumnMode } from "@swimlane/ngx-datatable";
import {  NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { AddFieldComponent } from "../add/add.component";
import { EditFieldComponent } from "../edit/edit.component";
import { ViewFormComponent } from "../view/view.component";
import {
  CdkDrag,
  CdkDragStart,
  CdkDropList,
  CdkDropListGroup,
  CdkDragMove,
  CdkDragEnter,
  moveItemInArray,
  CdkDragDrop,
} from "@angular/cdk/drag-drop";
import { ViewportRuler } from "@angular/cdk/overlay";
import { AddProcessComponent } from '../../processes/components/add/add.component';
import { finalize } from 'rxjs/operators';
import { UserService } from 'app/content/users/services/users.service';


@Component({
  selector: "app-design-department",
  templateUrl: "./design.component.html",
  styleUrls: ["./design.component.scss"],
})
export class DesignFormComponent extends BaseFormComponent implements OnInit {
  @ViewChild(CdkDropListGroup) listGroup: CdkDropListGroup<CdkDropList>;
  @ViewChild(CdkDropList) placeholder: CdkDropList;
  @Output() onItemClick: EventEmitter<any> = new EventEmitter();

  public target: CdkDropList;
  public targetIndex: number;
  public source: CdkDropList;
  public sourceIndex: number;
  public dragIndex: number;
  public activeContainer;

  form: any;
  elements: any[];
  processes: any[];
  serId: string;
  formCode: string;
  ColumnMode = ColumnMode;
  closeResult: string;
  headers: string[] = ["", "Field type", "Label", "Column width"];
  orderChanged: boolean = false;
  formSub: Subscription;
  breadcrum: BreadcrumType[] = [];
  links: any[]=[];
 

  cFlag: boolean;

  constructor(
    private viewportRuler: ViewportRuler,
    private _serviceForms: ServiceFormsService,
    private activatedRoute: ActivatedRoute,
    private _modal: NgbModal,
    private _translate: TranslateService,
    private route : RouterModule,
    public _userService: UserService,
  ) {
    super();
    this.formSub = _serviceForms.changeFormCrudEmitted$.subscribe(
      (crudType) => {
        this.formCode && this.getFormDetails(this.formCode);
      }
    );
    this.cFlag = this._serviceForms.countryFlag;  
  }

  ngOnInit() {


    let currentURL = window.location.href; 
    let shortenUrl = currentURL.split('forms/').pop();
    // let ServiceId= shortenUrl.substr(0, shortenUrl.indexOf('/')); 
    let ServiceId= this.activatedRoute.snapshot.paramMap.get('serId');
    this.formCode = this.activatedRoute.snapshot.paramMap.get("formId");

    
    this._serviceForms.setFormCode(this.formCode);
    this.formCode && this.getFormDetails(this.formCode);
    
    this._serviceForms.setServiceId(ServiceId);
    this.serId = this._serviceForms.serviceId;
    localStorage.setItem('serviceIdWithinProcess',ServiceId);
    if(!this.serId){
        
        this.serId = ServiceId;
    }
    this.serId?this.manageBreadcrum(this.serId):this.manageBreadcrum();
     this.getAllProcesses(localStorage.getItem('serviceIdWithinProcess'));

    let formCode = this._serviceForms.formCode;
    let formId = this._serviceForms.formId;
    formCode || formId? this.manageLinks(formCode,formId):this.manageLinks(formCode);  
  }
  
  manageLinks(formCode: string = '', formId: string = '') {

    let serviceURL;
    let serviceLabel = "Service List";

    let viewFormURL;
    let viewFormLabel = "View Form";

    let listOfApplicationsURL;
    let listOfApplicationsLabel = "Applications List";
    
    if(formCode){
      serviceURL  = "/services/list";
      viewFormURL = "/public/forms/formsubmit/"+formCode;
     
    }else{
      serviceURL  ="/services/list";
      viewFormURL = "/forms/list";
      
    }

    if(formId){
      listOfApplicationsURL = "/forms/applications/"+formId;
    }else{
      listOfApplicationsURL = "/forms/list";
    }

   
    this.links.push(
      {
        url:serviceURL,
        label: serviceLabel,
        
      },
      {
        url:viewFormURL,
        label: viewFormLabel,
        target:true
        
      },
      {
        url:listOfApplicationsURL,
        label: listOfApplicationsLabel
      },
      
    );

  }


 
  manageBreadcrum(serId: any = '') {
    let customUrl;
    if(!serId){
      customUrl = "/forms/list";
    }else{
      customUrl = "/forms/"+serId+"/list";
    }
    console.log(customUrl)
    this.breadcrum.push(
        {
          label: "Forms",
          url: customUrl,
        },
        {
          label: "Design form",
      }
    );
  }

  displayMessage(ev){
    if(this.processes.length>0){
      this._serviceForms.warningMessage("No procces found!", "Not found!");
    }
  }


  ngAfterViewInit() {
    console.log("place holder",this.placeholder);
    if(this.placeholder){
      let phElement = this.placeholder.element.nativeElement;
      phElement.style.display = "none";
      phElement.parentElement.removeChild(phElement);
    }
   
  }
  ngOnDestroy() {
    if (this.formSub) {
      this.formSub.unsubscribe();
    }
  }
  openViewModal() {
    const modalRef = this._modal.open(ViewFormComponent, { size: "lg" });
    modalRef.componentInstance.questions = this.elements;
    modalRef.result.then(
      (result) => {
        this.closeResult = `Closed with: ${result}`;
      },
      (reason) => {}
    );
  }
  openAddFieldModal() {
    const modalRef = this._modal.open(AddFieldComponent, { size: "lg" , backdrop: 'static', keyboard: false});
    modalRef.componentInstance.formId = this.formCode;
    modalRef.componentInstance.serId = this.serId;
    modalRef.result.then(
      (result) => {
        this.closeResult = `Closed with: ${result}`;
      },
      (reason) => {}
    );
  }


  openEditFieldModal(form: any) {
    const modalRef = this._modal.open(EditFieldComponent, { size: "lg",backdrop:"static",keyboard:false });
    modalRef.componentInstance.form = form;
    modalRef.componentInstance.formId = this.formCode;
    modalRef.result.then(
      (result) => {
        this.closeResult = `Closed with: ${result}`;
      },
      (reason) => {}
    );
  }

  getFormDetails(id: string) {
    this.isLoading = true;
    this._serviceForms.getFormById(id).subscribe(
      (data: any) => {
        console.log("form elements",data)
        this.isLoading = false;
        if (data.length == 0) {
          this._serviceForms.warningMessage("No form found!", "Not found!");
        } else {
          this.form = data.form;
          this._serviceForms.setFormId(this.form.id);
          this.elements = data.elements;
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
          this.deleteField(id);
        }
      });
  }
  deleteField(id: any) {
    this.isLoading = true;
    this._serviceForms.deleteField(id).subscribe(
      (res: any) => {
        this._serviceForms.successMessage(
          "Field deleted successfully!",
          "Deleted!"
        );
        this.getFormDetails(this.formCode);
      },
      (err: any) => {
        this.error = err;
      }
    );
  }

  updateFieldOrder() {
    console.log(this.elements.filter((el) => el.changed));
    let elementsToBeUpdated = this.elements.filter((el) => el.changed);

    elementsToBeUpdated.forEach((elem: any) => {
      delete elem.changed;
      this.updateFields(elem);
    });
  }

  updateFields(form: any) {
    this.isLoading = true;
    this.isSubmitting = true;
    form.form_id = this._serviceForms.formId;
    this._serviceForms.updateField(form).subscribe(
      (data: any) => {
        this._serviceForms.successMessage(
          "Fields order updated successfully!",
          "Updated!"
        );
      },
      (error: any) => {
        this.error = error;
      }
    );
  }


  /** 
   * 
   *  process part functionalities
   * 
  **/
  


  // get all processes based on form

  getAllProcesses(serId) {
    this.isLoading = true;
    this._serviceForms.getServiceProcesses(serId)
     .pipe(
      finalize(() => {
        this.isSubmitting = false;
        this.isLoading = false;
      })
    )
    .subscribe(
      (data: any) => {
        console.log("process list",data)
        this.isLoading = false;
        if (data.length == 0) {
          // this._serviceForms.warningMessage("No procces found!", "Not found!");
        } else {
          
          this.processes = data;
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  getServiceProcesses(service_id) {
    this.isLoading = true;
    this._serviceForms.getServiceProcesses(service_id)
    .pipe(
      finalize(() => {
        this.isSubmitting = false;
        this.isLoading = false;
      })
    )
    .subscribe(
      (data: any) => {
        console.log("process list",data)
        this.isLoading = false;
        if (data.length != 0) {
          this.processes = data;
        } 
      },
      (err: any) => {
        console.log(err);
      }
    );
  }


  // add a new process 
  openAddProcessModal() {
    const modalRef = this._modal.open(AddProcessComponent, { size: "lg" });
    modalRef.componentInstance.formId = this.formCode;
     modalRef.result.then(
       (result) => {
         this.closeResult = `Closed with: ${result}`; 
         this.getAllProcesses(this.serId);
        },
        (reason) => {
        }
      );
  }

  /** 
   * 
   * drag & drop functionalities
   * 
  **/


  dragMoved(e: CdkDragMove) {
    let point = this.getPointerPositionOnPage(e.event);

    this.listGroup._items.forEach((dropList) => {
      if (__isInsideDropListClientRect(dropList, point.x, point.y)) {
        this.activeContainer = dropList;
        return;
      }
    });
  }

  

  dropListDropped(any) {
    if (!this.target) return;
    console.log("DesignFormComponent -> dropListDropped -> this.target", this.target)

    let phElement = this.placeholder.element.nativeElement;
    let parent = phElement.parentElement;

    phElement.style.display = "none";

    parent.removeChild(phElement);
    parent.appendChild(phElement);
    console.log("DesignFormComponent -> dropListDropped -> this.source", this.source)
    parent.insertBefore(
      this.source.element.nativeElement,
      parent.children[this.sourceIndex]
    );

    this.target = null;
    this.source = null;

    if (this.sourceIndex != this.targetIndex)
      moveItemInArray(this.elements, this.sourceIndex, this.targetIndex);

    for (const index of this.elements.keys()) {
      if (this.elements[index].field_order != index + 1) {
        this.elements[index].changed = true;
        this.elements[index].field_order = index + 1;
      }
    }
    this.orderChanged = true;

    console.log(this.elements);
  }
  

  dropListEnterPredicate = (drag: CdkDrag, drop: CdkDropList) => {
    if (drop == this.placeholder) return true;

    if (drop != this.activeContainer) return false;

    let phElement = this.placeholder.element.nativeElement;
    let sourceElement = drag.dropContainer.element.nativeElement;
    let dropElement = drop.element.nativeElement;

    let dragIndex = __indexOf(
      dropElement.parentElement.children,
      this.source ? phElement : sourceElement
    );
    let dropIndex = __indexOf(dropElement.parentElement.children, dropElement);

    if (!this.source) {
      this.sourceIndex = dragIndex;
      this.source = drag.dropContainer;

      phElement.style.width = sourceElement.clientWidth + "px";
      phElement.style.height = sourceElement.clientHeight + "px";

      sourceElement.parentElement.removeChild(sourceElement);
    }

    this.targetIndex = dropIndex;
    this.target = drop;

    phElement.style.display = "";
    dropElement.parentElement.insertBefore(
      phElement,
      dropIndex > dragIndex ? dropElement.nextSibling : dropElement
    );

    this.placeholder._dropListRef.enter(
      drag._dragRef,
      drag.element.nativeElement.offsetLeft,
      drag.element.nativeElement.offsetTop
    );
    return false;
  };

  /** Determines the point of the page that was touched by the user. */
  getPointerPositionOnPage(event: MouseEvent | TouchEvent) {
    
    // `touches` will be empty for start/end events so we have to fall back to `changedTouches`.
    const point = __isTouchEvent(event)
      ? event.touches[0] || event.changedTouches[0]
      : event;
    const scrollPosition = this.viewportRuler.getViewportScrollPosition();

    return {
      x: point.pageX - scrollPosition.left,
      y: point.pageY - scrollPosition.top,
    };
  }
}

function __indexOf(collection, node) {
  return Array.prototype.indexOf.call(collection, node);
}

/** Determines whether an event is a touch event. */
function __isTouchEvent(event: MouseEvent | TouchEvent): event is TouchEvent {
  return event.type.startsWith("touch");
}

function __isInsideDropListClientRect(
  dropList: CdkDropList,
  x: number,
  y: number
) {
  const {
    top,
    bottom,
    left,
    right,
  } = dropList.element.nativeElement.getBoundingClientRect();
  return y >= top && y <= bottom && x >= left && x <= right;
  




}