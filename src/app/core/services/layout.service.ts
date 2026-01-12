import { Injectable } from "@angular/core";
import { Subject } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class LayoutService {
  private emitDirectionSource = new Subject<any>();
  changeDirectionEmitted$ = this.emitDirectionSource.asObservable();
  emitDirectionChange(change: any) {
    this.emitDirectionSource.next(change);
  }
}
