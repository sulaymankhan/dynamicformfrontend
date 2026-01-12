import { Component, OnInit, OnChanges, Input,ViewChild } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { ActivatedRoute, Router } from "@angular/router";
import * as XLSX from "xlsx";
import { LanguageService } from "app/core";
import { TranslateService } from "@ngx-translate/core";
import swal from "sweetalert2";
import { ServiceFormsService } from 'app/content/service-forms/services/serviceForms.service';
import { ClassGetter } from '@angular/compiler/src/output/output_ast';
import { CdkDragDrop,   CdkDragMove,moveItemInArray, transferArrayItem ,CdkDropList,CdkDropListGroup,CdkDrag} from '@angular/cdk/drag-drop';
import { ViewportRuler } from "@angular/cdk/overlay";
import { EditProcessComponent } from '../edit/edit.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { finalize } from "rxjs/operators";
import { UserService } from "app/content/users/services/users.service";
@Component({
  selector: "app-list-process",
  templateUrl: "./list.component.html",
  styleUrls: ["./list.component.scss"],
})
export class ListProcessesComponent extends BaseFormComponent {
  currentLanguage: string
  title: string;
  form: any;
  formId: string;
  public target: CdkDropList;
  public targetIndex: number;
  public source: CdkDropList;
  public sourceIndex: number;
  public dragIndex: number;
  public activeContainer;

  closeResult: string;
  public orderChanged=false;
  @ViewChild(CdkDropListGroup) listGroup: CdkDropListGroup<CdkDropList>;
  @ViewChild(CdkDropList) placeholder: CdkDropList;
  @Input() processes: any;
  constructor(
    private _serviceForms: ServiceFormsService,
    private _language: LanguageService,
    public _translate: TranslateService,
    private viewportRuler: ViewportRuler,
    private _modal: NgbModal,
    private activatedRoute: ActivatedRoute,
    public _userService:UserService,
   
  ) {
    super();
    this.currentLanguage = this._translate.store.currentLang;
    this.formId = this.activatedRoute.snapshot.paramMap.get("formId");
    this._serviceForms.setServiceId(this.activatedRoute.snapshot.paramMap.get('serId'))
    // console.log("list form id", this.formId);
   
  }
  // update existing process
  openEditProcessModal(process) {
    console.log("current clicked process data:" ,process);

    const modalRef = this._modal.open(EditProcessComponent, { size: "lg" });
    modalRef.componentInstance.form = process;
    modalRef.componentInstance.formId = this.formId;
    modalRef.componentInstance.service_id = this.activatedRoute.snapshot.paramMap.get('serId');
    this._serviceForms.setFormId(process.form_id);
    this.getAllProcesses(this.activatedRoute.snapshot.paramMap.get('serId'));
     modalRef.result.then(
       (result) => {
         this.closeResult = `Closed with: ${result}`; 
         this.getAllProcesses(this.activatedRoute.snapshot.paramMap.get('serId'));
        },(reason) => {}
      );
  }

  getServiceProcesses(service_id) {
    this.isLoading = true;
    this._serviceForms.getServiceProcesses(service_id).subscribe(
      (data: any) => {
        console.log("process list",data)
        this.isLoading = false;
        if (data.length !== 0) {
          this.processes = data;
        } 
      },
      (err: any) => {
        console.log(err);
      }
    );
  } 
  updateProcessOrder() {
   // console.log(this.processes.filter((el) => el.changed));
    let elementsToBeUpdated = this.processes.filter((el) => el.changed);

    elementsToBeUpdated.forEach((elem: any) => {
      delete elem.changed;
      this.updateProcesses
      (elem);
    });
  }
  updateProcesses(form: any) {
    this.isLoading = true;
    this.isSubmitting = true;
    
    form.form_id = this._serviceForms.formId;
    this._serviceForms.updateProcess(form).subscribe(
      (data: any) => {
        this._serviceForms.successMessage(
          "Process order updated successfully!",
          "Updated!"
        );
      },
      (error: any) => {
        this.error = error;
      }
    );
  }

// delete process
  
OpenDeleteProcessModal(id: any) {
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
        this.deleteProcess(id);
      }
    });
}
deleteProcess(id: any) {
  this.isLoading = true;
  this._serviceForms.deleteProcess(id).subscribe(
    (res: any) => {
      this._serviceForms.successMessage(
        "Process deleted successfully!",
        "Deleted!"
      );
      this.getAllProcesses(this._serviceForms.serviceId);
    },
    (err: any) => {
      this.error = err;
    }
  );
}

getAllProcesses(sId) {
  this.isLoading = true;
  this._serviceForms.getServiceProcesses(sId).
  pipe(
    finalize(() => {
      this.isSubmitting = false;
      this.isLoading = false;
    })
  ).subscribe(
    (data: any) => {
      if (data.length !== 0) {
        this.processes = data;
        // this._serviceForms.warningMessage("No procces found!", "Not found!");
      } },
    (err: any) => {
      console.log(err);
    }
  );
  }



  getProcessActions(process):string[] {
    let actionNameList:string[]=[];
    let processName:string='';
    
    this.processes.forEach(element => {
      if (process.actions.includes(element.id)) {
        processName = this._translate.currentLang === "en" ? element.english_name : this._translate.currentLang === "ps" ?element.pashto_name : element.dari_name;
        actionNameList.push(processName);
      }
    });
    return actionNameList;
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
  dropListProcessDropped(event) {
    //console.log("test");
    if (!this.target) return;
    console.log("target");
    let phElement = this.placeholder.element.nativeElement;
    let parent = phElement.parentElement;

    phElement.style.display = "none";

    parent.removeChild(phElement);
    parent.appendChild(phElement);
    console.log("DesignFormComponent -> dropListDropped -> this.source", this.source);
    console.log("Event ",event);
    parent.insertBefore(
      this.source.element.nativeElement,
      parent.children[this.sourceIndex]
    );

    this.target = null;
    this.source = null;

    if (this.sourceIndex != this.targetIndex)
      moveItemInArray(this.processes, this.sourceIndex, this.targetIndex);

    for (const index of this.processes.keys()) {
      if (this.processes[index].process_order != index + 1) {
        this.processes[index].changed = true;
        this.processes[index].process_order = index + 1;
      }
    }
    this.orderChanged = true;

    console.log(this.processes);
  }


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
  
 

