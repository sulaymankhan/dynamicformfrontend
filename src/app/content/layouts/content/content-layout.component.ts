import {
  Component,
  OnInit,
  AfterViewInit,
  ElementRef,
  Inject,
  Renderer2,
  ViewChild,
  OnDestroy,
} from "@angular/core";
import { Subscription } from "rxjs";

import { ConfigService } from "app/core/services/config.service";
import { DOCUMENT } from "@angular/common";
import { LayoutService } from "app/core/services/layout.service";

@Component({
  selector: "app-content-layout",
  templateUrl: "./content-layout.component.html",
  styleUrls: ["./content-layout.component.scss"],
})
export class ContentLayoutComponent implements OnInit, OnDestroy {
  direction: "ltr";
  @ViewChild("content-wrapper") wrapper: ElementRef;
  layoutSub: Subscription;

  constructor(
    private _layout: LayoutService,
    @Inject(DOCUMENT) private document: Document,
    private renderer: Renderer2
  ) {
    this.layoutSub = _layout.changeDirectionEmitted$.subscribe((direction) => {
      this.direction = direction;
    });
  }

  ngOnInit() {}

  ngOnDestroy() {
    if (this.layoutSub) {
      this.layoutSub.unsubscribe();
    }
  }
}
