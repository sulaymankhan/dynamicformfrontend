import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewFormEditComponent } from './view-form-edit.component';

describe('ViewFormEditComponent', () => {
  let component: ViewFormEditComponent;
  let fixture: ComponentFixture<ViewFormEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewFormEditComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewFormEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
