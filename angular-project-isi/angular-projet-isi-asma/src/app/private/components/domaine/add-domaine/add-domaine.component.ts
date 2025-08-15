import { Component, ElementRef, HostListener, Inject, ViewChild } from '@angular/core';
import { FormBuilder, NgForm } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { Domaine } from 'src/app/private/model/Domaine';
import { DomaineService } from 'src/app/private/services/domaine.service';

@Component({
  selector: 'app-add-domaine',
  templateUrl: './add-domaine.component.html',
  styleUrls: ['./add-domaine.component.css']
})
export class AddDomaineComponent {
      domaine: Domaine = { libelle:''};
      domaineId: string | null = null;
      @ViewChild('domaineForm') domaineForm!: NgForm;
      accountTypeInvalid: boolean = true;
      stateInvalid: boolean = true;
      saveDisabled: boolean = true;
    
      constructor(
        private domaineService: DomaineService,
        private route: ActivatedRoute,
        private router: Router,
        private el: ElementRef,
        private fb: FormBuilder,
        private snackBar: MatSnackBar,
        @Inject(MAT_DIALOG_DATA) public data: any,
        public dialogRef: MatDialogRef<AddDomaineComponent>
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
          this.domaineId = params.get('id');
          if (this.domaineId != null && this.domaineId != 'new') {
            this.displaydomaine(Number(this.domaineId));
          }
          console.log(this.domaineId);
        });
      }
    
      displaydomaine(id: number) {
        this.domaineService.getDomaineById(id).subscribe((res) => { this.domaine = res; });
      }
    
      savedomaine() {
          this.adddomaine();

      }
    
      adddomaine(): void {
        this.domaineService.getAllDomaine().subscribe((domaines) => {
          const libelleExists = domaines.some((emp) => emp.libelle === this.domaine.libelle);
            this.domaineService.addDomaine(this.domaine).subscribe((res) => {
              window.location.reload();
            });
            this.dialogRef.close();
          }
        );
      }
    
      checkFormValidity() {
        this.accountTypeInvalid = this.domaineForm.controls['role'].invalid && this.domaineForm.controls['role'].touched;
      }
    
      closeDialog(): void {
        this.dialogRef.close();
      }
  
  
  }
