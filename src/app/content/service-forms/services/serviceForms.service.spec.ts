import { TestBed } from "@angular/core/testing";

import { ServiceFormsService } from "./serviceForms.service";

describe("ServiceFormsService", () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it("should be created", () => {
    const service: ServiceFormsService = TestBed.get(ServiceFormsService);
    expect(service).toBeTruthy();
  });
});
