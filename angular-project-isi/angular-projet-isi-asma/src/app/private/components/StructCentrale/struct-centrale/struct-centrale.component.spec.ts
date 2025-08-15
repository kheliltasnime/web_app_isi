import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StructCentraleComponent } from './struct-centrale.component';

describe('StructCentraleComponent', () => {
  let component: StructCentraleComponent;
  let fixture: ComponentFixture<StructCentraleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StructCentraleComponent]
    });
    fixture = TestBed.createComponent(StructCentraleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
