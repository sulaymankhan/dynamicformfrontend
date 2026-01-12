import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CountryProvinceComponent } from './country-province.component';

describe('CountryProvinceComponent', () => {
  let component: CountryProvinceComponent;
  let fixture: ComponentFixture<CountryProvinceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CountryProvinceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CountryProvinceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
