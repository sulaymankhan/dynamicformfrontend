import { TestBed } from '@angular/core/testing';

import { ApplicationEventService } from './application-event.service';

describe('ApplicationEventService', () => {
  let service: ApplicationEventService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApplicationEventService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
