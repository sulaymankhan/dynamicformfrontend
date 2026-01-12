import { Injectable } from "@angular/core";
import { Subject, BehaviorSubject } from "rxjs";
import { TemplateConfig } from "./../../shared/template-config/config.interface";

@Injectable({
  providedIn: "root",
})
export class ConfigService {
  public templateConf: TemplateConfig;
  public main_panel_class:any={'main-panel':true};
  public isSideMenuVisible:boolean=true;
  public isTopNavVisible:boolean=true;
  constructor() {
    this.setConfigValue();
  }

  setConfigValue() {
    this.templateConf = {
      layout: {
        variant: "Light", // options:  Dark, Light & Transparent
        dir: "ltr", //Options: ltr, rtl
        customizer: {
          hidden: false, //options: true, false
        },
        sidebar: {
          collapsed: false, //options: true, false
          size: "sidebar-md", // Options: 'sidebar-lg', 'sidebar-md', 'sidebar-sm'
          backgroundColor: "primary", // Options: 'black', 'pomegranate', 'king-yna', 'ibiza-sunset', 'flickr', 'purple-bliss', 'man-of-steel', 'purple-love'

          /* If you want transparent layout add any of the following mentioned classes to backgroundColor of sidebar option :
            bg-glass-1, bg-glass-2, bg-glass-3, bg-glass-4, bg-hibiscus, bg-purple-pizzaz, bg-blue-lagoon, bg-electric-viloet, bg-protage, bg-tundora
          */
          backgroundImage: false, // Options: true, false | Set true to show background image
          backgroundImageURL: "assets/img/sidebar-bg/01.jpg",
        },
      },
    };
  }

  hideSideMenu(){
    this.isSideMenuVisible=false;
  }
  showSideMenu(){
    this.isSideMenuVisible=true;
  }

  hideTopNav(){
    this.isTopNavVisible=false;
  }
  showTopNav(){
    this.isTopNavVisible=true;
  }

  setMainPanelClass(panelClass){
    this.main_panel_class=panelClass;
  }
}
