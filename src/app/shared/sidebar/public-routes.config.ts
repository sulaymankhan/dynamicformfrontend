import { RouteInfo } from "./sidebar.metadata";

//Sidebar menu Routes and data
export const PUBLIC_ROUTES: RouteInfo[] = [
  {
    path: "/home",
    title: "Home",
    icon: "sitemap",
    class: "",
    badge: "",
    badgeClass: "",
    isExternalLink: false,
    submenu: [],
    permission: [""]
  },
  {
    path: "/landingPage",
    title: "MOFA",
    icon: "sitemap",
    class: "",
    badge: "",
    badgeClass: "",
    isExternalLink: false,
    submenu: [],
    permission: [""]
  },
  {
    path: "/departments",
    title: "Departments",
    icon: "list",
    class: "",
    badge: "",
    badgeClass: "",
    isExternalLink: false,
    submenu: [],
    permission: ["departments"]
  },
  {
    path: "/centers",
    title: "Centers",
    icon: "list",
    class: "",
    badge: "",
    badgeClass: "",
    isExternalLink: false,
    submenu: [],
    permission: ["centers"]
  },
  {
    path: "/services",
    title: "Services",
    icon: "listUl",
    class: "",
    badge: "",
    badgeClass: "",
    isExternalLink: false,
    submenu: [],
    permission: ["services"]
  },
  {
    path: "/forms",
    title: "Forms",
    icon: "forms",
    class: "",
    badge: "",
    badgeClass: "",
    isExternalLink: false,
    submenu: [],
    permission: ["forms"]
  },
  
  {
    path: "/users",
    title: "Users",
    icon: "user",
    class: "",
    badge: "",
    badgeClass: "",
    isExternalLink: false,
    submenu: [],
    permission: ["users"]
  },
  {
    path: "/events",
    title: "Events",
    icon: "forms",
    class: "",
    badge: "",
    badgeClass: "",
    isExternalLink: false,
    submenu: [],
    permission:[ "events"]
  },
];
