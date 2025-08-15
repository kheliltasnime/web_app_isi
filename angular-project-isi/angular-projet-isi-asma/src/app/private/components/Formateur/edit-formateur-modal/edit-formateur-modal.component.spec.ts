import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditFormateurModalComponent } from './edit-formateur-modal.component';

describe('EditFormateurModalComponent', () => {
  let component: EditFormateurModalComponent;
  let fixture: ComponentFixture<EditFormateurModalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EditFormateurModalComponent]
    });
    fixture = TestBed.createComponent(EditFormateurModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
