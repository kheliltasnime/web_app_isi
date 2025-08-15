import { Component, ElementRef, HostListener, Inject, ViewChild } from '@angular/core';
import { FormBuilder, NgForm } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { Participant } from 'src/app/private/model/Participant';
import { Profile } from 'src/app/private/model/Profile';
import { StructCentrale } from 'src/app/private/model/StructCentrale';
import { StructRegionale } from 'src/app/private/model/StructRegionale';
import { ParticipantService } from 'src/app/private/services/Participant.service';
import { ProfileService } from 'src/app/private/services/profile.service';
import { StructCentraleService } from 'src/app/private/services/StructCentrale.service';
import { StructRegionaleService } from 'src/app/private/services/StructRegionale.service';

@Component({
  selector: 'app-add-participant',
  templateUrl: './add-participant.component.html',
  styleUrls: ['./add-participant.component.css']
})
export class AddParticipantComponent {
  Participant: Participant = { 
    nom: '', 
    prenom: '', 
    email: '', 
    telephone: 0,  
    structCentrale: null,
    structRegionale: null,
    profil: null
  };
  structCentrales: StructCentrale[] = [];
  structRegionales: StructRegionale[] = [];
  profiles: Profile[] = [];
  ParticipantId: string | null = null;
  @ViewChild('ParticipantForm') ParticipantForm!: NgForm;
  isLoading = false;

  constructor(
    private ParticipantService: ParticipantService,
    private structCentraleService: StructCentraleService,
    private structRegionaleService: StructRegionaleService,
    private profileService: ProfileService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: { Participant: Participant },
    public dialogRef: MatDialogRef<AddParticipantComponent>
  ) { 
    if (data?.Participant) {
      this.Participant = {...data.Participant};
    }
  }

  ngOnInit(): void {
    this.loadstructCentrale();
    this.loadstructRegionale();
    this.loadprofile();
  }

  loadstructCentrale(): void {
    this.structCentraleService.getAllStructCentrale().subscribe(
      (domaines: StructCentrale[]) => {
        this.structCentrales = domaines;
      },
      (error) => {
        console.error('Erreur lors du chargement des domaines:', error);
        this.snackBar.open('Erreur lors du chargement des domaines', 'Fermer', { duration: 3000 });
      }
    );
  }

  loadstructRegionale(): void {
    this.structRegionaleService.getAllStructRegionale().subscribe(
      (domaines: StructRegionale[]) => {
        this.structRegionales = domaines;
      },
      (error) => {
        console.error('Erreur lors du chargement des domaines:', error);
        this.snackBar.open('Erreur lors du chargement des domaines', 'Fermer', { duration: 3000 });
      }
    );
  }

  loadprofile(): void {
    this.profileService.getAllProfile().subscribe(
      (domaines: Profile[]) => {
        this.profiles = domaines;
      },
      (error) => {
        console.error('Erreur lors du chargement des domaines:', error);
        this.snackBar.open('Erreur lors du chargement des domaines', 'Fermer', { duration: 3000 });
      }
    );
  }

  saveParticipant() {
    if (this.ParticipantForm.invalid) {
      this.snackBar.open('Veuillez remplir tous les champs obligatoires', 'Fermer', { duration: 3000 });
      return;
    }

    this.isLoading = true;

    if (this.Participant.id) {
      this.updateParticipant(this.Participant.id);
    } else {
      this.addParticipant();
    }
  }

  comparestructCentrale(d1: StructCentrale | null, d2: StructCentrale | null): boolean {
    return d1 && d2 ? d1.id === d2.id : d1 === d2;
  }

  comparestructRegionale(d1: StructRegionale | null, d2: StructRegionale | null): boolean {
    return d1 && d2 ? d1.id === d2.id : d1 === d2;
  }

  compareprofile(d1: Profile | null, d2: Profile | null): boolean {
    return d1 && d2 ? d1.id === d2.id : d1 === d2;
  }

  addParticipant(): void {
    console.log('Données à envoyer:', this.Participant); // Debug
    
    this.ParticipantService.addParticipant(this.Participant).subscribe({
      next: (res) => {
        console.log('Réponse du serveur:', res); // Debug
        this.snackBar.open('Participant ajoutée avec succès', 'Fermer', { duration: 3000 });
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

  updateParticipant(id: number) {
    this.ParticipantService.editParticipant(id, this.Participant).subscribe({
      next: (res) => {
        this.snackBar.open('Participant modifiée avec succès', 'Fermer', { duration: 3000 });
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
