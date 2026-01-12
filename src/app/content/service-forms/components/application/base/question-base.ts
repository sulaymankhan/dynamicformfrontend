import { camelCase } from "@swimlane/ngx-datatable";
import { FormGroup } from '@angular/forms';

export class QuestionBase<T> {
  id: number;
  key: string;
  label_en: string;
  label_ps: string;
  label_fa: string;
  hint_en: string;
  hint_ps: string;
  hint_fa: string;
  form_id: number;
  field_order: number;
  column_width: number;
  type: string;
  required: boolean;
  created_at: string;
  options: {
    label_en: string;
    label_ps: string;
    label_fa: string;
    value: string;
  }[];

  validations: {
    id: string;
    field_id: string;
    name: string;
    value: string;
  }[];
  name: string;
  allowedLanguages=['fa','ps','en'];
  constructor(
    options: {
      value?: T;
      key?: string;
      label?: string;
      required?: boolean;
      order?: number;
      controlType?: string;
      type?: string;
      options?: { key: string; value: string }[];
    } = {}
  ) {
    this.key = camelCase(this.label_en);
    this.label_en = this.label_en;
    this.label_ps = this.label_ps;
    this.label_fa = this.label_fa;
    this.hint_en = this.hint_en;
    this.hint_ps = this.hint_ps;
    this.hint_fa = this.hint_fa;
    this.field_order = this.field_order;
    this.type = this.type;
    this.options = this.options || [];
  }

}



/*
  Copyright Google LLC. All Rights Reserved.
  Use of this source code is governed by an MIT-style license that
  can be found in the LICENSE file at http://angular.io/license
  */
