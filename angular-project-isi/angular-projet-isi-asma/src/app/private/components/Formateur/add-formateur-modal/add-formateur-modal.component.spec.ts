import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddFormateurModalComponent } from './add-formateur-modal.component';

describe('AddFormateurModalComponent', () => {
  let component: AddFormateurModalComponent;
  let fixture: ComponentFixture<AddFormateurModalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddFormateurModalComponent]
    });
    fixture = TestBed.createComponent(AddFormateurModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
