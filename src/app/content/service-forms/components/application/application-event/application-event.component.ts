
import { Component, OnInit } from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { ActivatedRoute, Router } from "@angular/router";
import { LanguageService } from "app/core";
import { TranslateService } from "@ngx-translate/core";
import swal from "sweetalert2";
import { ColumnMode } from "@swimlane/ngx-datatable";

import { debounce } from 'lodash';
import { ApplicationEventService } from './application-event.service';

@Component({
  selector: 'app-application-event',
  templateUrl: './application-event.component.html',
  styleUrls: ['./application-event.component.scss']
})
export class ApplicationEventComponent extends BaseFormComponent
  implements OnInit {
  events: any[];
  ColumnMode = ColumnMode;
  isTableView: boolean = true;
  currentStyles: string[] = [];
  rows = new Array<any>();
  title: string;
  searchKeyword: string;
  allEvents: any;
  constructor(
    private _eventService: ApplicationEventService,
    private activatedRoute: ActivatedRoute,
    private _language: LanguageService,
    private _translate: TranslateService,
    private router: Router
  ) {
    super();
    // this.searchByQuery = debounce(this.searchByQuery, 1000)
  }

  ngOnInit() {
    this.getAllEvents();
    this.title = "List of all application events";
  }

  get totalCount(): string {
    return this.events
      ? `${this._translate.instant("Total events")}: ${this.events.length
      }`
      : "";
  }
  getAllEvents() {
    this.isLoading = true;
    this._eventService.getAll().subscribe(
      (data: any) => {
        this.rows = data;
        this.isLoading = false;
        if (data.length == 0) {
          this._eventService.warningMessage("No application events found!", "Not found!");
        } else {
          this.events = data;
          this.allEvents = data;     
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }
  // getUsers(id: string) {
  //   this.isLoading = true;
  //   this._eventService.getById(id).subscribe(
  //     (data: any) => {
  //       // console.log(data);
  //       this.isLoading = false;
  //       if (data.length == 0) {
  //         this._eventService.warningMessage("No user found!", "Not found!");
  //       } else {
  //         this.users = data;
  //       }
  //     },
  //     (err: any) => {
  //       console.log(err);
  //     }
  //   );
  // }
  // deleteConfirmText(id: any) {
  //   swal
  //     .fire({
  //       title: this._translate.instant("Are you sure?"),
  //       text: this._translate.instant("You won't be able to revert this!"),
  //       type: "warning",
  //       showCancelButton: true,
  //       confirmButtonColor: "#009da0",
  //       cancelButtonColor: "#d33",
  //       confirmButtonText: this._translate.instant("Yes, delete it!"),
  //       cancelButtonText: this._translate.instant("Cancel"),
  //     })
  //     .then((result) => {
  //       if (result.value) {
  //         this.deleteUser(id);
  //       }
  //     });
  // }
  // deleteUser(id: any) {
  //   this.isLoading = true;
  //   this._eventService.deleteUser(id).subscribe(
  //     (res: any) => {
  //       this._eventService.successMessage(
  //         "User deleted successfully!",
  //         "Deleted!"
  //       );
  //       this.userId ? this.getUsers(this.userId) : this.getAllUsers();
  //     },
  //     (err: any) => {
  //       this.error = err;
  //     }
  //   );
  // }


  // // search function
  // search(keyword) {
  //     this.users = this.allUsers.filter((u) => {
  //       return u.name.toLowerCase().match(keyword.toLowerCase());
  //     });
  // }


  searchByQuery(keyword) {
    this.isLoading = true;
    this._eventService.searchByQuery(keyword).subscribe(
      (data: any) => {
        this.isLoading = false; 
        if (data.length == 0) {
          console.log("all events",this.allEvents);
          this.events = this.allEvents;
          this._eventService.warningMessage("No event found!", "Not found!");
        } else {
          this.events = data;
          console.log('the event',this.events);
        }
      },
      (err: any) => {
        console.log(err);
      }
    );
  }
  get tableStyles(): string {
    return (
      (this.isTableView ? "table" : "listview") +
      " " +
      this.currentStyles.join(" ")
    );
  }

}
