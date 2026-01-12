import {
  Component,
  OnInit,
  ElementRef,
  Inject,
  Renderer2,
  AfterViewInit,
  OnDestroy,
  ViewChild,
} from "@angular/core";
import { TranslateService } from "@ngx-translate/core";
import { ConfigService } from "app/core/services/config.service";
import { LayoutService } from "app/core/services/layout.service";
import { Subscription } from "rxjs";

var fireRefreshEventOnWindow = function () {
  var evt = document.createEvent("HTMLEvents");
  evt.initEvent("resize", true, false);
  window.dispatchEvent(evt);
};

@Component({
  selector: "app-public-layout",
  templateUrl: "./public-layout.component.html",
  styleUrls: ["./public-layout.component.scss"],
})
export class PublicLayoutComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild("sidebarBgImage", { static: true }) sidebarBgImage: ElementRef;
  @ViewChild("appSidebar", { static: true }) appSidebar: ElementRef;
  @ViewChild("wrapper", { static: true }) wrapper: ElementRef;
  direction: "ltr";

  hideSidebar: boolean;
  layoutSub: Subscription;
  iscollapsed = false;
  isSidebar_sm = false;
  isSidebar_lg = false;
  bgColor = "primary";
  public config: any = {};

  constructor(private _layout: LayoutService, public _config: ConfigService) {
    //event emitter call from direction
    this.layoutSub = this._layout.changeDirectionEmitted$.subscribe(
      (direction) => {
        this.direction = direction;
      }
    );
  }

  ngOnInit() {
    this.config = this._config.templateConf;
  }

  ngAfterViewInit() {}

  ngOnDestroy() {
    if (this.layoutSub) {
      this.layoutSub.unsubscribe();
    }
  }
  toggleHideSidebar($event: boolean): void {
    setTimeout(() => {
      this.hideSidebar = $event;
    }, 0);
  }
}
