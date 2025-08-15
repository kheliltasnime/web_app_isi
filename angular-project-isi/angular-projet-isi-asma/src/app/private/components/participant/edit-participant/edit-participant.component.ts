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
  selector: 'app-edit-participant',
  templateUrl: './edit-participant.component.html',
  styleUrls: ['./edit-participant.component.css']
})
export class EditParticipantComponent {
          Participant:Participant = {nom: '', prenom: '',email: '',telephone: 0,structCentrale: {libelle:''},structRegionale: {region:''},profil: {libelle:''} };
          ParticipantId: string |null = null;
           @ViewChild('ParParticipantForm')ParticipantForm!: NgForm;
           accountTypeInvalid: boolean = true;
           stateInvalid:boolean=true;
           saveDisabled: boolean = true;
           structCentrale: StructCentrale[] = [];
           structRegionale: StructRegionale[] = [];
           profile: Profile[] = [];
             
           constructor(
             private ParticipantService:ParticipantService ,
             private structCentraleService: StructCentraleService,
             private structRegionaleService: StructRegionaleService,
             private profileService: ProfileService,
             private route: ActivatedRoute,
             private router: Router,
             private el: ElementRef,
             private fb: FormBuilder,
             private snackBar: MatSnackBar,
             @Inject(MAT_DIALOG_DATA) public data: any,
             public dialogRef: MatDialogRef<EditParticipantComponent>
               ){ }
           
         
               @HostListener('input', ['$event']) onInputChange(event: any) {
                 const initialValue = this.el.nativeElement.value;
                 this.el.nativeElement.value = initialValue.replace(/[^0-9]*/g, '');
                 if (initialValue !== this.el.nativeElement.value) {
                   event.stopPropagation();
                 }
               }
               ngOnInit(): void {
                 this.ParticipantId = this.data.ParParticipantId;
                 this.Participant = this.data.ParParticipant;
                 console.log("ParParticipant : ", this.ParticipantId);
                 console.log("ParParticipant : ", this.Participant);
                 this.loadstructCentrale();
                 this.loadstructRegionale();
                 this.loadprofile();
             }
             
         
           displayParParticipant(id : number){
             this.ParticipantService.getParticipantById(id).subscribe((res) =>
             {this.Participant = res ;});
           }
         
           saveParParticipant(){
             const ParticipantId = this.data.ParParticipantId;
             console.log("employe 1 : ",ParticipantId)
             if (ParticipantId) {
               this.updateParticipant(ParticipantId);
               console.log("employe 2 : ",ParticipantId)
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
     
          loadstructCentrale(): void {
            this.structCentraleService.getAllStructCentrale().subscribe(
              (domaines: StructCentrale[]) => {
                this.structCentrale = domaines;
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
                this.structRegionale = domaines;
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
                this.profile = domaines;
              },
              (error) => {
                console.error('Erreur lors du chargement des domaines:', error);
                this.snackBar.open('Erreur lors du chargement des domaines', 'Fermer', { duration: 3000 });
              }
            );
          }
        
     
           updateParticipant (id: number){
             console.log("employe 2 : ", this.Participant)
             this.ParticipantService
             .editParticipant(id, this.Participant)
             .subscribe((res) => {
               console.log(res);
               window.location.reload();
             });
             this.dialogRef.close();
           }
         
           checkFormValidity() {
             this.accountTypeInvalid = this.ParticipantForm.controls['role'].invalid && this.ParticipantForm.controls['role'].touched;
           }
         
           closeDialog(): void {
             this.dialogRef.close();
           }
}
