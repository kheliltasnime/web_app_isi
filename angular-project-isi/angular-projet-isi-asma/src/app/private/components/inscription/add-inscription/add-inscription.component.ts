import { Component, ElementRef, HostListener, Inject, ViewChild } from '@angular/core';
import { FormBuilder, NgForm } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { Inscription } from 'src/app/private/model/Inscription';
import { InscriptionService } from 'src/app/private/services/inscription.service';
import { Participant } from 'src/app/private/model/Participant';
import { Formation } from 'src/app/private/model/Formation';
import { Observable, map, startWith } from 'rxjs';
import { ParticipantService } from 'src/app/private/services/Participant.service';
import { FormationService } from 'src/app/private/services/Formation.service';

@Component({
  selector: 'app-add-inscription',
  templateUrl: './add-inscription.component.html',
  styleUrls: ['./add-inscription.component.css']
})
export class AddInscriptionComponent {
  inscription: Inscription = {
    participant: null, 
    formation: null
  };
  inscriptionId: string | null = null;
  @ViewChild('inscriptionForm') inscriptionForm!: NgForm;

  // Autocomplete properties
  participants: Participant[] = [];
  filteredParticipants!: Observable<Participant[]>;
  formations: Formation[] = [];
  filteredFormations!: Observable<Formation[]>;

  constructor(
    private inscriptionService: InscriptionService,
    private participantService: ParticipantService,
    private formationService: FormationService,
    private route: ActivatedRoute,
    private router: Router,
    private el: ElementRef,
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<AddInscriptionComponent>,
  ) { }

  @HostListener('input', ['$event']) onInputChange(event: any) {
    if (!this.el?.nativeElement?.value) return;
    
    const initialValue = this.el.nativeElement.value;
    this.el.nativeElement.value = initialValue.replace(/[^0-9]*/g, '');
    if (initialValue !== this.el.nativeElement.value) {
      event.stopPropagation();
    }
  }

  ngOnInit(): void {
    this.loadParticipants();
    this.loadFormations();

    if (this.data?.inscription) {
      this.inscription = {...this.data.inscription};
    }
    
    this.route.paramMap.subscribe(params => {
      this.inscriptionId = params.get('id');
      if (this.inscriptionId && this.inscriptionId !== 'new') {
        this.displayInscription(Number(this.inscriptionId));
      }
    });
  }

  loadParticipants(): void {
    this.participantService.getAllParticipant().subscribe({
      next: (participants) => {
        this.participants = participants;
        this.setupParticipantFilter();
      },
      error: (err) => console.error('Error loading participants', err)
    });
  }

  loadFormations(): void {
    this.formationService.getAllFormation().subscribe({
      next: (formations) => {
        this.formations = formations;
        this.setupFormationFilter();
      },
      error: (err) => console.error('Error loading formations', err)
    });
  }

  setupParticipantFilter(): void {
    this.filteredParticipants = this.inscriptionForm.controls['participant'].valueChanges.pipe(
      startWith(''),
      map(value => (typeof value === 'string' ? value : this.displayParticipantFn(value))),
      map(name => (name ? this.filterParticipants(name) : this.participants.slice()))
    );
  }

  setupFormationFilter(): void {
    this.filteredFormations = this.inscriptionForm.controls['formation'].valueChanges.pipe(
      startWith(''),
      map(value => (typeof value === 'string' ? value : this.displayFormationFn(value))),
      map(title => (title ? this.filterFormations(title) : this.formations.slice()))
    );
  }

  private filterParticipants(name: string): Participant[] {
    const filterValue = name.toLowerCase();
    return this.participants.filter(participant => 
      (participant.prenom + ' ' + participant.nom).toLowerCase().includes(filterValue));
  }

  private filterFormations(title: string): Formation[] {
    const filterValue = title.toLowerCase();
    return this.formations.filter(formation => 
      formation.titre?.toLowerCase().includes(filterValue));
  }

  displayParticipantFn(participant: Participant): string {
    return participant ? `${participant.prenom} ${participant.nom}` : '';
  }

  displayFormationFn(formation: Formation): string {
    return formation?.titre ?? '';
  }

  displayInscription(id: number) {
    this.inscriptionService.getInscriptionById(id).subscribe({
      next: (res) => this.inscription = res,
      error: (err) => {
        console.error(err);
        this.snackBar.open('Error loading inscription', 'Close', {duration: 3000});
      }
    });
  }

  saveInscription() {
    if (!this.inscriptionForm.valid) {
      this.snackBar.open('Please fill all required fields', 'Close', {duration: 3000});
      return;
    }

    if (this.inscription?.id) {
      this.updateInscription(this.inscription.id);
    } else {
      this.addInscription();
    }
  }

  addInscription(): void {
    this.inscriptionService.addInscription(this.inscription).subscribe({
      next: (res) => {
        this.snackBar.open('Inscription created successfully', 'Close', {duration: 2000});
        this.dialogRef.close(true);
      },
      error: (err) => {
        console.error(err);
        this.snackBar.open('Error creating inscription', 'Close', {duration: 3000});
      }
    });
  }

  updateInscription(id: number) {
    this.inscriptionService.editInscription(id, this.inscription).subscribe({
      next: (res) => {
        this.snackBar.open('Inscription updated', 'Close', {duration: 2000});
        this.dialogRef.close(true);
      },
      error: (err) => {
        console.error(err);
        this.snackBar.open('Error updating inscription', 'Close', {duration: 3000});
      }
    });
  }

  closeDialog(): void {
    this.dialogRef.close();
  }
}