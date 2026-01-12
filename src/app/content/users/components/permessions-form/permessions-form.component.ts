import { Component, OnInit } from '@angular/core';
import { FormBuilder,Validators } from "@angular/forms";
import { NgbModal, NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { TranslateService } from '@ngx-translate/core';
import { BaseFormComponent } from 'app/core';
import { finalize } from 'rxjs/operators';
import { LanguageService } from '../../../../core/services/language.service';
import { UserService } from '../../services/users.service';

@Component({
  selector: 'app-permessions-form',
  templateUrl: './permessions-form.component.html',
  styleUrls: ['./permessions-form.component.scss']
})
export class PermessionsFormComponent extends BaseFormComponent  implements OnInit {
  modules:any[]=[{
    "name":"Department",
    "value":"department"
  },
  {
    "name":"Forms",
    "value":"forms"
  },
  {
    "name":"Applications",
    "value":"applications"
  },
  {
    "name":"Users",
    "value":"users"
  }];

  actions:any[]=[{
    "name":"Create",
    "value":"create"
  },
  {
    "name":"Update",
    "value":"update"
  },
  {
    "name":"Delete",
    "value":"delete"
  },
  {
    "name":"View",
    "value":"view"
  }];

  moduleValue:any;
  InstructionsFa:any;
  InstructionsPs:any;
  permessionValue:any = '';
  actionValue:any;
  direction: string;

  constructor(private formBuilder: FormBuilder, 
    public _translate:TranslateService, 
    private _lang: LanguageService,
    private _user:UserService,
    private _modal: NgbActiveModal) {
    super();
  }

  ngOnInit() {
    this.createForm();
   
      // this.formValue && this.populateForm();

    // let lang = this._translate.currentLang;
    // this.setDirection(lang);
     
    
  }
  private createForm() {
    this.form = this.formBuilder.group({
      id: "",
      name: [""],
      module: ["", Validators.required],
      action: ["", Validators.required]
    });
  }

  // private populateForm() {
  //   this.form.setValue({
  //     id: this.formValue.id,
  //     name: this.formValue.name,
  //   });
  // }


  submit(){
    //may be some code
    let formValue = this.form.value;

    if(this.actionValue && this.moduleValue){
      this.permessionValue = "/"+this.moduleValue+"/"+this.actionValue;
      }

    let permessionObject = {
      "name":this.permessionValue,
      "guard_name":"api",
      "descriptions":{
        "moduleName":formValue.module,
        "actionName":formValue.action,
        "details":{
          "pashto":this.InstructionsPs,
          "dari":this.InstructionsFa
        }
      }
    };


    this.isLoading = true;
    this.isSubmitting = true;
    this._user
      .addPermession(permessionObject)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.isLoading = false;
        })
      )
      .subscribe(
        (data: any) => {
          this._user.successMessage("Permession added successfully!");
          this._modal.close();
         
        },
        (error: any) => {
          this.error = error.error;
        }
      );



    console.log("the form value", permessionObject);
    
  }



  // setDirection(langShortForm: string) {
  //   if (langShortForm == "ps" || langShortForm == "fa") {
  //     this.direction = "rtl";
  //   }
    
  // }
}
