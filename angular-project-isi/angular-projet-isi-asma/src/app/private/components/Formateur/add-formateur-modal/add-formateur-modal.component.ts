import { Component, Inject, ViewChild, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { Formateur } from 'src/app/private/model/Formateur';
import { Employeur } from 'src/app/private/model/employeur';
import { FormateurService } from 'src/app/private/services/Formateur.service';
import { EmployeurService } from 'src/app/private/services/employeur.service';

@Component({
  selector: 'app-add-formateur-modal',
  templateUrl: './add-formateur-modal.component.html',
  styleUrls: ['./add-formateur-modal.component.css']
})
export class AddFormateurModalComponent implements OnInit {
  formateur: Formateur = { 
    nom: '', 
    prenom: '', 
    email: '', 
    telephone: 0, 
    type: '', 
    employeur: null
  };
   employeurs: Employeur[] = [];
   formateurId: string | null = null;
   types: string[] = ['INTERNE', 'EXTERNE'];
   @ViewChild('formateurForm') formateurForm!: NgForm;
   isLoading = false;
 
   constructor(
     private formateurService: FormateurService,
     private employeurService: EmployeurService,
     private route: ActivatedRoute,
     private router: Router,
     private snackBar: MatSnackBar,
     @Inject(MAT_DIALOG_DATA) public data: { formateur: Formateur },
     public dialogRef: MatDialogRef<AddFormateurModalComponent>
   ) { 
     if (data?.formateur) {
       this.formateur = {...data.formateur};
     }
   }
 
   ngOnInit(): void {
     this.loademployeurs();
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
 
   saveformateur() {
     if (this.formateurForm.invalid) {
       this.snackBar.open('Veuillez remplir tous les champs obligatoires', 'Fermer', { duration: 3000 });
       return;
     }
 
     this.isLoading = true;
 
     if (this.formateur.id) {
       this.updateformateur(this.formateur.id);
     } else {
       this.addformateur();
     }
   }
 
   compareemployeurs(d1: Employeur | null, d2: Employeur | null): boolean {
     return d1 && d2 ? d1.id === d2.id : d1 === d2;
   }
 
   addformateur(): void {
     console.log('Données à envoyer:', this.formateur); // Debug
     
     this.formateurService.addFormateur(this.formateur).subscribe({
       next: (res) => {
         console.log('Réponse du serveur:', res); // Debug
         this.snackBar.open('formateur ajoutée avec succès', 'Fermer', { duration: 3000 });
         this.dialogRef.close(true);
       },
       error: (err) => {
         console.error('Erreur complète:', err); // Debug plus détaillé
         console.error('Message d\'erreur:', err.message);
         console.error('Statut:', err.status);
         console.error('Erreur:', err.error);
         
         this.snackBar.open(`Erreur: ${err.error?.message || 'Serveur indisponible'}`, 'Fermer', { duration: 5000 });
         this.isLoading = false;
       }
     });
   }
 
   updateformateur(id: number) {
     this.formateurService.editFormateur(id, this.formateur).subscribe({
       next: (res) => {
         this.snackBar.open('formateur modifiée avec succès', 'Fermer', { duration: 3000 });
         this.dialogRef.close(true);
       },
       error: (err) => {
         console.error('Erreur lors de la modification:', err);
         this.snackBar.open('Erreur lors de la modification', 'Fermer', { duration: 3000 });
         this.isLoading = false;
       }
     });
   }
 
   closeDialog(): void {
     this.dialogRef.close();
   }
  }