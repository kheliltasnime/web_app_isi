import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddUtilisateurModalComponent } from './add-utilisateur-modal.component';

describe('AddUtilisateurModalComponent', () => {
  let component: AddUtilisateurModalComponent;
  let fixture: ComponentFixture<AddUtilisateurModalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddUtilisateurModalComponent]
    });
    fixture = TestBed.createComponent(AddUtilisateurModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
