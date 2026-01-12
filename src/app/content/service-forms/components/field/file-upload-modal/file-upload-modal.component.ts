import { Component, Input, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import swal from "sweetalert2";
import { faCloudUploadAlt } from "@fortawesome/free-solid-svg-icons";
import { DropzoneConfigInterface } from "ngx-dropzone-wrapper";
import { BaseFormComponent } from 'app/core';
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";
import {
  FormBuilder,
  Validators,
} from "@angular/forms";
import { ServiceFormsService } from 'app/content/service-forms/services/serviceForms.service';
const defaultConfig: DropzoneConfigInterface = {
  clickable: true,
  addRemoveLinks: true,
};

@Component({
  selector: 'app-file-upload-modal',
  templateUrl: './file-upload-modal.component.html',
  styleUrls: ['./file-upload-modal.component.scss']
})
export class FileUploadModalComponent extends BaseFormComponent implements OnInit {

  errorMsg: any;
  base64Image="";
  listOfPaths: string[];
  uploadResult:string;
  uploadedFile:any[]=[];
  @Input() formValue: any;

  singleConfig: DropzoneConfigInterface = {
    ...defaultConfig,
    ...{
      maxFiles: 1
    }
  };

  constructor(
    private formBuilder: FormBuilder,
    private _translate: TranslateService,
    private activeModal: NgbActiveModal,
    private _serviceForms: ServiceFormsService,
  ) {
    super();
  }

  ngOnInit(): void {
    this.createForm
  }

  private createForm() {
    this.form = this.formBuilder.group({
      logo: ["", Validators.required],
    });
  }


  public onUploadError(args: any): void {
    swal
      .fire({
        title: this._translate.instant("File type error"),
        text: this._translate.instant(
          "You won't be able to upload this type of file"
        ),
        type: "warning",
        showCancelButton: false,
        cancelButtonColor: "#d33",
        confirmButtonColor: "#009da0",
        confirmButtonText: this._translate.instant("Ok"),
        cancelButtonText: this._translate.instant("Cancel")
      })
      .then(result => {
        console.log("on error =>", args);
      });
  }

  onUploadInit(args: any): void {
    // onUploadInit
    console.log("on upload init =>", args);
  }

  onUploadSuccess(args: any , type:string): void {
    swal.fire({
        title: this._translate.instant(this._translate.instant("upload file success")),
        text: this._translate.instant("_"),
        type: "success",
        showCancelButton: false,
        cancelButtonColor: "#d33",
        confirmButtonColor: "#009da0",
        confirmButtonText: this._translate.instant("Ok"),
        cancelButtonText: this._translate.instant("Cancel")
      })
      .then(result => {
        this.uploadResult=this._translate.instant("upload file success");
        this.uploadedFile.push(args[1].path);

        this.attachToApplication();
        setTimeout(() => {
          this.activeModal.close();
        }, 1500);
      });
   
  }

  onRemove(args: any, type: any): void {
    if (type == "single") {
    
    }
  }

  attachToApplication() {
    let appId = this.formValue._id;
    this._serviceForms.attachProcessUploads(appId, { "file": this.uploadedFile })
      .subscribe(
        (data: any) => {
          console.log("attach process file succesfully");
        },
        (error: any) => {
          this.error = error;
        }
      );
  }
}
