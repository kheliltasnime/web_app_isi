import { Component, ElementRef, HostListener, Inject, ViewChild } from '@angular/core';
import { FormBuilder, NgForm } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { Employeur } from 'src/app/private/model/employeur';
import { EmployeurService } from 'src/app/private/services/employeur.service';

@Component({
  selector: 'app-add-employeur',
  templateUrl: './add-employeur.component.html',
  styleUrls: ['./add-employeur.component.css']
})
export class AddEmployeurComponent {
        employeur: Employeur = { nomEmployeur:''};
        employeurId: string | null = null;
        @ViewChild('employeurForm') employeurForm!: NgForm;
        accountTypeInvalid: boolean = true;
        stateInvalid: boolean = true;
        saveDisabled: boolean = true;
      
        constructor(
          private employeurService: EmployeurService,
          private route: ActivatedRoute,
          private router: Router,
          private el: ElementRef,
          private fb: FormBuilder,
          private snackBar: MatSnackBar,
          @Inject(MAT_DIALOG_DATA) public data: any,
          public dialogRef: MatDialogRef<AddEmployeurComponent>
        ) { }
      
        @HostListener('input', ['$event']) onInputChange(event: any) {
          const initialValue = this.el.nativeElement.value;
          this.el.nativeElement.value = initialValue.replace(/[^0-9]*/g, '');
          if (initialValue !== this.el.nativeElement.value) {
            event.stopPropagation();
          }
        }
      
        ngOnInit(): void {
          this.route.paramMap.subscribe(params => {
            this.employeurId = params.get('id');
            if (this.employeurId != null && this.employeurId != 'new') {
              this.displayemployeur(Number(this.employeurId));
            }
            console.log(this.employeurId);
          });
        }
      
        displayemployeur(id: number) {
          this.employeurService.getEmployeurById(id).subscribe((res) => { this.employeur = res; });
        }
      
        saveemployeur() {
            this.addemployeur();
  
        }
      
        addemployeur(): void {
          this.employeurService.getAllEmployeur().subscribe((employeurs) => {
            const libelleExists = employeurs.some((emp) => emp.nomEmployeur === this.employeur.nomEmployeur);
              this.employeurService.addEmployeur(this.employeur).subscribe((res) => {
                window.location.reload();
              });
              this.dialogRef.close();
            }
          );
        }
      
        checkFormValidity() {
          this.accountTypeInvalid = this.employeurForm.controls['role'].invalid && this.employeurForm.controls['role'].touched;
        }
      
        closeDialog(): void {
          this.dialogRef.close();
        }

}
