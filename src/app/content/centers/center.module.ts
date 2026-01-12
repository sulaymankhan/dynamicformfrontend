import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CreateComponent } from './components/create/create.component';
import { ListComponent } from './components/list/list.component';
import { CenterRoutingModule } from './center-routing.module';
import { SharedModule } from 'app/shared/shared.module';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { EditComponent } from './components/edit/edit.component';



@NgModule({
  declarations: [
    ...CenterRoutingModule.declarations,
    CreateComponent,
    ListComponent,
    EditComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    NgxDatatableModule,
    CenterRoutingModule
  ]
})
export class CenterModule { }
