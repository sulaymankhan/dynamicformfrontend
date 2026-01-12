import { TestBed } from '@angular/core/testing';

import { PubliFormsService } from './publi-forms.service';

describe('PubliFormsService', () => {
  let service: PubliFormsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PubliFormsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
