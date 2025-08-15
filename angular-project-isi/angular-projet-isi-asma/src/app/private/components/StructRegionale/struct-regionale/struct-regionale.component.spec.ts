import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StructRegionaleComponent } from './struct-regionale.component';

describe('StructRegionaleComponent', () => {
  let component: StructRegionaleComponent;
  let fixture: ComponentFixture<StructRegionaleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StructRegionaleComponent]
    });
    fixture = TestBed.createComponent(StructRegionaleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
