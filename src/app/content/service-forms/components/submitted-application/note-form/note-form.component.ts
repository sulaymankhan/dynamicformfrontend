import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,

} from "@angular/core";
import { BaseFormComponent } from "app/core/base/base-form-component";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";

@Component({
  selector: 'app-note-form',
  templateUrl: './note-form.component.html',
  styleUrls: ['./note-form.component.scss']
})
export class NoteFormComponent extends BaseFormComponent implements OnInit {
  @Input() public isSubmitting = false;
  @Input() formMode: string;
  @Input() formValue: any;
  @Output() result: EventEmitter<any> = new EventEmitter<Object>();
  constructor(private formBuilder: FormBuilder,) {
    super();
  }

  ngOnInit() {
    this.createForm();
    
    if (this.formMode === "edit") {
      this.formValue && this.populateForm();
    }

    
  }
  private createForm() {
    this.form = this.formBuilder.group({
      _id:"",
      description: ["", Validators.required],
    });
  }

  private populateForm() {
    this.form.setValue({
      _id: this.formValue._id,
      description: this.formValue.description,
    });
  }

  submit() {

    const a = {
      create: this.addForm,
      edit: this.putForm,
    };

    /**
     * Submit based on the @formMode
     */
    a[this.formMode].call(this);
  }

  addForm() {
    this.result.emit(this.form.value);
  }
  putForm() {
    this.result.emit(this.form.value);
  }
  get getActionButtonText() {
    return this.formMode === "edit" ? "Update" : "Add";
  }
}
