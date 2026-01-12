import { FormGroup } from "@angular/forms";
import {
  faLanguage,
  faAddressBook,
  faMapMarkedAlt,
  faPlusCircle,
  faEdit,
  faImage,
  faCloudUploadAlt,
  faTrashAlt,
  faListAlt,
  faMapMarkerAlt,
  faPhoneAlt,
  faEnvelope,
  faEllipsisH,
  faUser,
  faCog,
  faSignOutAlt,
  faFileExcel,
  faListUl,
  faSitemap,
  faPencilRuler,
  faEye,
  faCheckCircle,
  faClipboardList,
  faChevronCircleRight,
  faThList,
  faInfoCircle,
  faTimesCircle,
  faClipboard,
  faAlignCenter,
  faFilePdf,
  faSearch,
} from "@fortawesome/free-solid-svg-icons";

export class BaseFormComponent {
  public error: any;
  public passwordError: string;
  public currentPage: number = 0;
  public form: FormGroup;
  public isLoading = false;
  public isSubmitting = false;

  icons = {
    language: faLanguage,
    contact: faAddressBook,
    address: faMapMarkedAlt,
    add: faPlusCircle,
    edit: faEdit,
    image: faImage,
    cloudUpload: faCloudUploadAlt,
    delete: faTrashAlt,
    list: faListAlt,
    marker: faMapMarkerAlt,
    phone: faPhoneAlt,
    email: faEnvelope,
    ellipsisH: faEllipsisH,
    user: faUser,
    settings: faCog,
    signOut: faSignOutAlt,
    excel: faFileExcel,
    listUl: faListUl,
    sitemap: faSitemap,
    design: faPencilRuler,
    view: faEye,
    save: faCheckCircle,
    options: faClipboardList,
    chevronRight: faChevronCircleRight,
    forms: faThList,
    exclamation: faInfoCircle,
    close: faTimesCircle,
    notes: faClipboard,
    application: faAlignCenter,
    pdf: faFilePdf,
    search:faSearch,
  };
}
