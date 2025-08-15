import { Component, ElementRef, HostListener, Inject, ViewChild } from '@angular/core';
import { FormBuilder, NgForm } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { StructCentrale } from 'src/app/private/model/StructCentrale';
import { StructCentraleService } from 'src/app/private/services/StructCentrale.service';

@Component({
  selector: 'app-add-struct-centrale',
  templateUrl: './add-struct-centrale.component.html',
  styleUrls: ['./add-struct-centrale.component.css']
})
export class AddStructCentraleComponent {
        structCentrale: StructCentrale = { libelle:''};
        StructCentraleId: string | null = null;
        @ViewChild('StructCentraleForm') StructCentraleForm!: NgForm;
        accountTypeInvalid: boolean = true;
        stateInvalid: boolean = true;
        saveDisabled: boolean = true;
      
        constructor(
          private StructCentraleService: StructCentraleService,
          private route: ActivatedRoute,
          private router: Router,
          private el: ElementRef,
          private fb: FormBuilder,
          private snackBar: MatSnackBar,
          @Inject(MAT_DIALOG_DATA) public data: any,
          public dialogRef: MatDialogRef<AddStructCentraleComponent>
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
            this.StructCentraleId = params.get('id');
            if (this.StructCentraleId != null && this.StructCentraleId != 'new') {
              this.displayStructCentrale(Number(this.StructCentraleId));
            }
            console.log(this.StructCentraleId);
          });
        }
      
        displayStructCentrale(id: number) {
          this.StructCentraleService.getStructCentraleById(id).subscribe((res) => { this.structCentrale = res; });
        }
      
        saveStructCentrale() {
            this.addStructCentrale();
  
        }
      
        addStructCentrale(): void {
          this.StructCentraleService.getAllStructCentrale().subscribe((StructCentrales) => {
            const libelleExists = StructCentrales.some((emp) => emp.libelle === this.structCentrale.libelle);
              this.StructCentraleService.addStructCentrale(this.structCentrale).subscribe((res) => {
                window.location.reload();
              });
              this.dialogRef.close();
            }
          );
        }
      
        checkFormValidity() {
          this.accountTypeInvalid = this.StructCentraleForm.controls['role'].invalid && this.StructCentraleForm.controls['role'].touched;
        }
      
        closeDialog(): void {
          this.dialogRef.close();
        }
    

}
