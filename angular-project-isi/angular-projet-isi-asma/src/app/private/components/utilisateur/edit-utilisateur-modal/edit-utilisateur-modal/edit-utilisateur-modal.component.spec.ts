import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditUtilisateurModalComponent } from './edit-utilisateur-modal.component';

describe('EditUtilisateurModalComponent', () => {
  let component: EditUtilisateurModalComponent;
  let fixture: ComponentFixture<EditUtilisateurModalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EditUtilisateurModalComponent]
    });
    fixture = TestBed.createComponent(EditUtilisateurModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
