import { Component, ElementRef, HostListener, Inject, ViewChild } from '@angular/core';
import { FormBuilder, NgForm } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Formation } from 'src/app/private/model/Formation';
import { FormationService } from 'src/app/private/services/Formation.service';

@Component({
  selector: 'app-edit-formation',
  templateUrl: './edit-formation.component.html',
  styleUrls: ['./edit-formation.component.css']
})
export class EditFormationComponent {
      formation : Formation ={duree: 0,budget:0,domaine:{libelle:''}};
      formationId: string |null = null;
      @ViewChild('formationForm') formationForm!: NgForm;
        
      constructor(
        private formationService: FormationService ,
        private route: ActivatedRoute,
        private router: Router,
        private el: ElementRef,
        private fb: FormBuilder,
        @Inject(MAT_DIALOG_DATA) public data: any,
        public dialogRef: MatDialogRef<EditFormationComponent>
          ){ }
      
    
          @HostListener('input', ['$event']) onInputChange(event: any) {
            const initialValue = this.el.nativeElement.value;
            this.el.nativeElement.value = initialValue.replace(/[^0-9]*/g, '');
            if (initialValue !== this.el.nativeElement.value) {
              event.stopPropagation();
            }
          }
          ngOnInit(): void {
            this.formationId = this.data.formationId;
            this.formation = this.data.formation;
            console.log("formation : ", this.formationId);
            console.log("formation : ", this.formation);
        }
        
    
      displayformation(id : number){
        this.formationService.getFormationById(id).subscribe((res) =>
        {this.formation = res ;});
      }
    
      saveformation(){
        const formationId = this.data.formationId;
        console.log("employe 1 : ", formationId)
        if (formationId) {
          this.updateformation(formationId);
          console.log("employe 2 : ", formationId)
        }
      }
    
    
      updateformation (id: number){
        console.log("employe 2 : ", this.formation)
        this.formationService
        .editFormation(id, this.formation)
        .subscribe((res) => {
          console.log(res);
          window.location.reload();
        });
        this.dialogRef.close();
      }
    
      closeDialog(): void {
        this.dialogRef.close();
      }

}
