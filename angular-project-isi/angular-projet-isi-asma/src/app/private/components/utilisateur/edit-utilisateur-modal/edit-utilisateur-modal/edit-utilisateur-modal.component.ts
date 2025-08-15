import { Component, ElementRef, HostListener, Inject, ViewChild } from '@angular/core';
import { FormBuilder, NgForm } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Utilisateur } from 'src/app/private/model/Utilisateur';
import { UtilisateurService } from 'src/app/private/services/utilisateur.service';

@Component({
  selector: 'app-edit-utilisateur-modal',
  templateUrl: './edit-utilisateur-modal.component.html',
  styleUrls: ['./edit-utilisateur-modal.component.css']
})
export class EditUtilisateurModalComponent {
    utilisateur : Utilisateur ={nom: '',prenom:'',telephone:0};
    roles: string[]=['ADMIN','UTILISATEUR','RESPONSABLE'];
    states: string[] = ['Active', 'Inactive'];
    utilisateurId: string |null = null;
    @ViewChild('utilisateurForm') utilisateurForm!: NgForm;
    accountTypeInvalid: boolean = true;
    stateInvalid:boolean=true;
    saveDisabled: boolean = true;
  
  jobs: string[] = ['developper','HR'];
  
    constructor(
      private utilisateurService: UtilisateurService ,
      private route: ActivatedRoute,
      private router: Router,
      private el: ElementRef,
      private fb: FormBuilder,
      @Inject(MAT_DIALOG_DATA) public data: any,
      public dialogRef: MatDialogRef<EditUtilisateurModalComponent>
        ){ }
    
  
        @HostListener('input', ['$event']) onInputChange(event: any) {
          const initialValue = this.el.nativeElement.value;
          this.el.nativeElement.value = initialValue.replace(/[^0-9]*/g, '');
          if (initialValue !== this.el.nativeElement.value) {
            event.stopPropagation();
          }
        }
        ngOnInit(): void {
          this.utilisateurId = this.data.utilisateurId;
          this.utilisateur = this.data.utilisateur;
          console.log("utilisateur : ", this.utilisateurId);
          console.log("utilisateur : ", this.utilisateur);
      }
      
  
    displayutilisateur(id : number){
      this.utilisateurService.getUtilisateurById(id).subscribe((res) =>
      {this.utilisateur = res ;});
    }
  
    saveutilisateur(){
      const utilisateurId = this.data.utilisateurId;
      console.log("employe 1 : ", utilisateurId)
      if (utilisateurId) {
        this.updateutilisateur(utilisateurId);
        console.log("employe 2 : ", utilisateurId)
      }
    }
  
  
    updateutilisateur (id: number){
      console.log("employe 2 : ", this.utilisateur)
      this.utilisateurService
      .editUtilisateur(id, this.utilisateur)
      .subscribe((res) => {
        console.log(res);
        window.location.reload();
      });
      this.dialogRef.close();
    }
  
    checkFormValidity() {
      this.accountTypeInvalid = this.utilisateurForm.controls['role'].invalid && this.utilisateurForm.controls['role'].touched;
    }
  
    closeDialog(): void {
      this.dialogRef.close();
    }

}
