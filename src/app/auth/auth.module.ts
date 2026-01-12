import { NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { SharedModule } from "app/shared/shared.module";

import { AuthRoutingModule } from "./auth-routing.module";

@NgModule({
  declarations: [AuthRoutingModule.declarations],
  imports: [SharedModule, AuthRoutingModule, FormsModule, ReactiveFormsModule],
})
export class AuthModule {}
