import {
  Component,
  OnInit,
  Input,
  ViewChild,
  OnDestroy,
  ElementRef,
  Renderer2,
  AfterViewInit,
} from "@angular/core";

import { ROUTES } from "./sidebar-routes.config";
import { PUBLIC_ROUTES } from "./public-routes.config";
import { RouteInfo } from "./sidebar.metadata";
import { Router, ActivatedRoute } from "@angular/router";
import { TranslateService } from "@ngx-translate/core";
import { customAnimations } from "../animations/custom-animations";
import { ConfigService } from "app/core/services/config.service";
import { LayoutService } from "app/core/services/layout.service";
import { Subscription } from "rxjs";
import { ApiService, BaseFormComponent } from "app/core";
import { UserService } from "app/content/users/services/users.service";

@Component({
  selector: "app-sidebar",
  templateUrl: "./sidebar.component.html",
  animations: customAnimations,
})
export class SidebarComponent
  extends BaseFormComponent
  implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild("toggleIcon") toggleIcon: ElementRef;
  public menuItems: any[];
  depth: number;
  activeTitle: string;
  activeTitles: string[] = [];
  expanded: boolean;
  nav_collapsed_open = false;
  logoUrl = "assets/img/logos/logo-without-text.png";
  public config: any = {};
  layoutSub: Subscription;
  @Input() isPublic:boolean=false;
  constructor(
    private elementRef: ElementRef,
    private renderer: Renderer2,
    private router: Router,
    private route: ActivatedRoute,
    public translate: TranslateService,
    public configService: ConfigService,
    private _api:ApiService,
    private layoutService: LayoutService,
    public _userService: UserService
  ) {
    super();
    if (this.depth === undefined) {
      this.depth = 0;
      this.expanded = true;
    }
  }

  ngOnInit() {
    this.config = this.configService.templateConf;
    if(this.isPublic){
      this.setPublicRoutes();
      this._userService._isPublic=true;
    }else{
      if(!this._userService.hasRole('super_admin')){
        ROUTES [0] ={
          path: "home",
          title: "Dashboard",
          icon: "sitemap",
          class: "",
          badge: "",
          badgeClass: "",
          isExternalLink: false,
          submenu: [],
          permission:["dashboard"]
        }
      }
      this.menuItems = ROUTES;
    }

  }

  ngAfterViewInit() {
    setTimeout(() => {
      if (this.config.layout.sidebar.collapsed != undefined) {
        if (this.config.layout.sidebar.collapsed === true) {
          this.expanded = false;
          this.renderer.addClass(
            this.toggleIcon.nativeElement,
            "ft-toggle-left"
          );
          this.renderer.removeClass(
            this.toggleIcon.nativeElement,
            "ft-toggle-right"
          );
          this.nav_collapsed_open = true;
        } else if (this.config.layout.sidebar.collapsed === false) {
          this.expanded = true;
          this.renderer.removeClass(
            this.toggleIcon.nativeElement,
            "ft-toggle-left"
          );
          this.renderer.addClass(
            this.toggleIcon.nativeElement,
            "ft-toggle-right"
          );
          this.nav_collapsed_open = false;
        }
      }
   
    }, 0);
   
  }

  ngOnDestroy() {
    if (this.layoutSub) {
      this.layoutSub.unsubscribe();
    }
  }

  toggleSlideInOut() {
    this.expanded = !this.expanded;
  }

  handleToggle(titles) {
    this.activeTitles = titles;
  }

  // NGX Wizard - skip url change
  ngxWizardFunction(path: string) {
    if (path.indexOf("forms/ngx") !== -1)
      this.router.navigate(["forms/ngx/wizard"], { skipLocationChange: false });
  }
  setPublicRoutes(){
   
    this.translate.get("Track").subscribe((label: string) => {
      this.menuItems=[
        { 
        path:"/public/home",
        title:"خدمات",
        icon:'sitemap',
        class:'',
        badge:'',
        badgeClass:'',
        isExternalLink:false,
        submenu:[]
        }
      ];
      this.menuItems.push({
        path: "/public/forms/track",
        title: label,
        icon: "search",
        class: "",
        badge: "",
        badgeClass: "",
        isExternalLink: false,
        submenu: [],
      });
    });
  
   
  }
  setMenuItems(services){
    for( let s of services ){
        let orgExists = this.menuItems.filter((o:any)=>{ return s.org_id==o.id;});
        if( orgExists.length == 0 ){
            this.menuItems.push({
              path:"/public/home/"+s.org_id,
              title:s.org_dari_name,
              icon:'sitemap',
              class:'',
              badge:'',
              badgeClass:'',
              isExternalLink:false,
              submenu:[],
              id:s.org_id
            
            });
        } 
    }
    console.log('THE WORLD',this.menuItems);
  }

  public getMenuTitle(){
    if(this.isPublic){
      return 'organizationList';
    } 
    return "Public Services";
  } 
 
}
