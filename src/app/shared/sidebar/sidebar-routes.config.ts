import { RouteInfo } from "./sidebar.metadata";

//Sidebar menu Routes and data
export const ROUTES: RouteInfo[] = [
  {
    path: "/dashboard",
    title: "Dashboard",
    icon: "sitemap",
    class: "",
    badge: "",
    badgeClass: "",
    isExternalLink: false,
    submenu: [],
    permission:["dashboard"]
  },
  {
    path: "/organizations",
    title: "Organizations",
    icon: "sitemap",
    class: "",
    badge: "",
    badgeClass: "",
    isExternalLink: false,
    submenu: [],
    permission: ["organizations",'/organizations/create','/organizations/update','/organizations/delete','/organizations/show'],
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
    permission: ["departments",'/departments/create','/departments/update','/departments/delete','/departments/show']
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
    permission: ["centers",'/centers/create','/centers/update','/centers/delete','/centers/show']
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
    permission: ["services",'/services/create','/services/update','/services/delete','/services/show']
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
    permission: ["forms",'/forms/create','/forms/update','/forms/delete','/forms/show']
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
    permission: ["users",'/users/create','/users/update','/users/delete','/users/show']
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
    permission: ["events",'/events/create','/events/update','/events/delete','/events/show']
  },
];
