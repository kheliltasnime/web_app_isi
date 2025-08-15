import { Component, ElementRef, HostListener, Inject, ViewChild } from '@angular/core';
import { FormBuilder, NgForm } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { Profile } from 'src/app/private/model/Profile';
import { ProfileService } from 'src/app/private/services/profile.service';

@Component({
  selector: 'app-add-profile',
  templateUrl: './add-profile.component.html',
  styleUrls: ['./add-profile.component.css']
})
export class AddProfileComponent {
   profile: Profile = { libelle:''};
        profileId: string | null = null;
        @ViewChild('profileForm') profileForm!: NgForm;
        accountTypeInvalid: boolean = true;
        stateInvalid: boolean = true;
        saveDisabled: boolean = true;
      
        constructor(
          private profileService: ProfileService,
          private route: ActivatedRoute,
          private router: Router,
          private el: ElementRef,
          private fb: FormBuilder,
          private snackBar: MatSnackBar,
          @Inject(MAT_DIALOG_DATA) public data: any,
          public dialogRef: MatDialogRef<AddProfileComponent>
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
            this.profileId = params.get('id');
            if (this.profileId != null && this.profileId != 'new') {
              this.displayprofile(Number(this.profileId));
            }
            console.log(this.profileId);
          });
        }
      
        displayprofile(id: number) {
          this.profileService.getProfileById(id).subscribe((res) => { this.profile = res; });
        }
      
        saveprofile() {
            this.addprofile();
  
        }
      
        addprofile(): void {
          this.profileService.getAllProfile().subscribe((profiles) => {
            const libelleExists = profiles.some((emp) => emp.libelle === this.profile.libelle);
              this.profileService.addProfile(this.profile).subscribe((res) => {
                window.location.reload();
              });
              this.dialogRef.close();
            }
          );
        }
      
        checkFormValidity() {
          this.accountTypeInvalid = this.profileForm.controls['role'].invalid && this.profileForm.controls['role'].touched;
        }
      
        closeDialog(): void {
          this.dialogRef.close();
        }
    
    

}
