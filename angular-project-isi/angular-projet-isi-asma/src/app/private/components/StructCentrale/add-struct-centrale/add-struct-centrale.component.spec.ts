import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddStructCentraleComponent } from './add-struct-centrale.component';

describe('AddStructCentraleComponent', () => {
  let component: AddStructCentraleComponent;
  let fixture: ComponentFixture<AddStructCentraleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddStructCentraleComponent]
    });
    fixture = TestBed.createComponent(AddStructCentraleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
