import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { ServiceFormsService } from 'app/content/service-forms/services/serviceForms.service';

@Component({
  selector: 'app-trackapplication',
  templateUrl: './trackapplication.component.html',
  styleUrls: ['./trackapplication.component.scss']
})
export class TrackapplicationComponent implements OnInit {

  constructor( private _serviceForms: ServiceFormsService,private translate: TranslateService) { }
  public trackingEvents:Array<any>=[];
  trackingForm = new FormGroup({
    trackingNumber: new FormControl(''),
  });
  errorMessage:string="";
  ngOnInit(): void {

  }

  trackApplication(){
    this.errorMessage ="";
    this.trackingEvents=[];
    this._serviceForms.trackApplicationWithoutToken(this.trackingForm.get('trackingNumber').value,'ps').subscribe((res:any)=>{
        this.trackingEvents = res;
    },()=>{
        this.errorMessage = "درخواستی پیدا نشد";
    });
  }

}
