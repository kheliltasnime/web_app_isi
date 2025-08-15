import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddStructRegionaleComponent } from './add-struct-regionale.component';

describe('AddStructRegionaleComponent', () => {
  let component: AddStructRegionaleComponent;
  let fixture: ComponentFixture<AddStructRegionaleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddStructRegionaleComponent]
    });
    fixture = TestBed.createComponent(AddStructRegionaleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
