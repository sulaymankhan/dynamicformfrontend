import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PermessionsFormComponent } from './permessions-form.component';

describe('PermessionsFormComponent', () => {
  let component: PermessionsFormComponent;
  let fixture: ComponentFixture<PermessionsFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PermessionsFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PermessionsFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
