import { Component, ElementRef, HostListener, Inject, ViewChild } from '@angular/core';
import { FormBuilder, NgForm } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { Employeur } from 'src/app/private/model/employeur';
import { Formateur } from 'src/app/private/model/Formateur';
import { EmployeurService } from 'src/app/private/services/employeur.service';
import { FormateurService } from 'src/app/private/services/Formateur.service';

@Component({
  selector: 'app-edit-formateur-modal',
  templateUrl: './edit-formateur-modal.component.html',
  styleUrls: ['./edit-formateur-modal.component.css']
})
export class EditFormateurModalComponent {
    formateur: Formateur = {nom: '', prenom: '',email: '',telephone: 0,type: '',employeur: {nomEmployeur:''} };
      formateurId: string |null = null;
      types: string[] = ['INTERNE', 'EXTERNE'];
      @ViewChild('formateurForm') formateurForm!: NgForm;
      accountTypeInvalid: boolean = true;
      stateInvalid:boolean=true;
      saveDisabled: boolean = true;
      employeurs: Employeur[] = [];
        
      constructor(
        private formateurService: FormateurService ,
           private employeurService: EmployeurService,
        private route: ActivatedRoute,
        private router: Router,
        private el: ElementRef,
        private fb: FormBuilder,
        private snackBar: MatSnackBar,
        @Inject(MAT_DIALOG_DATA) public data: any,
        public dialogRef: MatDialogRef<EditFormateurModalComponent>
          ){ }
      
    
          @HostListener('input', ['$event']) onInputChange(event: any) {
            const initialValue = this.el.nativeElement.value;
            this.el.nativeElement.value = initialValue.replace(/[^0-9]*/g, '');
            if (initialValue !== this.el.nativeElement.value) {
              event.stopPropagation();
            }
          }
          ngOnInit(): void {
            this.formateurId = this.data.formateurId;
            this.formateur = this.data.formateur;
            console.log("formateur : ", this.formateurId);
            console.log("formateur : ", this.formateur);
            this.loademployeurs();
        }
        
    
      displayformateur(id : number){
        this.formateurService.getFormateurById(id).subscribe((res) =>
        {this.formateur = res ;});
      }
    
      saveformateur(){
        const formateurId = this.data.formateurId;
        console.log("employe 1 : ", formateurId)
        if (formateurId) {
          this.updateformateur(formateurId);
          console.log("employe 2 : ", formateurId)
        }
      }
    
      compareemployeurs(d1: Employeur | null, d2: Employeur | null): boolean {
        return d1 && d2 ? d1.id === d2.id : d1 === d2;
      }

      loademployeurs(): void {
        this.employeurService.getAllEmployeur().subscribe(
          (employeurs: Employeur[]) => {
            this.employeurs = employeurs;
          },
          (error) => {
            console.error('Erreur lors du chargement des employeurs:', error);
            this.snackBar.open('Erreur lors du chargement des employeurs', 'Fermer', { duration: 3000 });
          }
        );
      }

      updateformateur (id: number){
        console.log("employe 2 : ", this.formateur)
        this.formateurService
        .editFormateur(id, this.formateur)
        .subscribe((res) => {
          console.log(res);
          window.location.reload();
        });
        this.dialogRef.close();
      }
    
      checkFormValidity() {
        this.accountTypeInvalid = this.formateurForm.controls['role'].invalid && this.formateurForm.controls['role'].touched;
      }
    
      closeDialog(): void {
        this.dialogRef.close();
      }
  

}
