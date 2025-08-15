import { Component, ElementRef, HostListener, Inject, ViewChild, OnInit } from '@angular/core';
import { FormBuilder, NgForm } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { Formation } from 'src/app/private/model/Formation';
import { Domaine } from 'src/app/private/model/Domaine';
import { FormationService } from 'src/app/private/services/Formation.service';
import { DomaineService } from 'src/app/private/services/domaine.service';

@Component({
  selector: 'app-add-formation',
  templateUrl: './add-formation.component.html',
  styleUrls: ['./add-formation.component.css']
})
export class AddFormationComponent implements OnInit {
  formation: Formation = { 
    titre: '', 
    annee: new Date().getFullYear(), 
    datedebut: '',
    datefin: '',
    duree: 0, 
    budget: 0, 
    domaine: null
  };
  
  domaines: Domaine[] = [];
  maxDate = '2099-12-31'; // Vous pouvez ajuster cette valeur selon vos besoins
  formationId: string | null = null;
  @ViewChild('formationForm') formationForm!: NgForm;
  isLoading = false;
  today = new Date().toISOString().split('T')[0]; // Pour la validation des dates

  constructor(
    private formationService: FormationService,
    private domaineService: DomaineService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: { formation: Formation },
    public dialogRef: MatDialogRef<AddFormationComponent>
  ) { 
    if (data?.formation) {
      this.formation = {...data.formation};
    }
  }

  ngOnInit(): void {
    this.loadDomaines();
  }

  loadDomaines(): void {
    this.domaineService.getAllDomaine().subscribe(
      (domaines: Domaine[]) => {
        this.domaines = domaines;
      },
      (error) => {
        console.error('Erreur lors du chargement des domaines:', error);
        this.snackBar.open('Erreur lors du chargement des domaines', 'Fermer', { duration: 3000 });
      }
    );
  }

  validateDates(): boolean {
    if (this.formation.datedebut && this.formation.datefin) {
      return new Date(this.formation.datefin) >= new Date(this.formation.datedebut);
    }
    return true;
  }

  saveformation() {
    if (this.formationForm.invalid) {
      this.snackBar.open('Veuillez remplir tous les champs obligatoires', 'Fermer', { duration: 3000 });
      return;
    }

    if (!this.validateDates()) {
      this.snackBar.open('La date de fin doit être après la date de début', 'Fermer', { duration: 3000 });
      return;
    }

    this.isLoading = true;

    if (this.formation.id) {
      this.updateformation(this.formation.id);
    } else {
      this.addformation();
    }
  }

  compareDomaines(d1: Domaine | null, d2: Domaine | null): boolean {
    return d1 && d2 ? d1.id === d2.id : d1 === d2;
  }

  addformation(): void {
    this.formationService.addFormation(this.formation).subscribe({
      next: (res) => {
        this.snackBar.open('Formation ajoutée avec succès', 'Fermer', { duration: 3000 });
        this.dialogRef.close(true);
      },
      error: (err) => {
        console.error('Erreur:', err);
        this.snackBar.open(`Erreur: ${err.error?.message || 'Serveur indisponible'}`, 'Fermer', { duration: 5000 });
        this.isLoading = false;
      }
    });
  }

  updateformation(id: number) {
    this.formationService.editFormation(id, this.formation).subscribe({
      next: (res) => {
        this.snackBar.open('Formation modifiée avec succès', 'Fermer', { duration: 3000 });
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