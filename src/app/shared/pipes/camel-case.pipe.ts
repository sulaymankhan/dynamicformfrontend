import { Pipe, PipeTransform } from "@angular/core";
import { camelCase } from "@swimlane/ngx-datatable";

@Pipe({
  name: "camelcase",
})
export class CamelCasePipe implements PipeTransform {
  constructor() {}

  transform(value: any): any {
    return camelCase(value);
  }
}
