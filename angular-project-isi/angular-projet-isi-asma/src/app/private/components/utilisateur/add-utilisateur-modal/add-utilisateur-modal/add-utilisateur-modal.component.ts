import { Component, ElementRef, HostListener, Inject, ViewChild } from '@angular/core';
import { FormBuilder, NgForm } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { Utilisateur } from 'src/app/private/model/Utilisateur';
import { EmailService } from 'src/app/private/services/email.service';
import { AppNotification, NotifService } from 'src/app/private/services/notif.service';
import { UtilisateurService } from 'src/app/private/services/utilisateur.service';

@Component({
  selector: 'app-add-utilisateur-modal',
  templateUrl: './add-utilisateur-modal.component.html',
  styleUrls: ['./add-utilisateur-modal.component.css']
})
export class AddUtilisateurModalComponent {
    utilisateur: Utilisateur = { login:'',nom: '', prenom: '', telephone: 0,email: '',password: '',role: '',statut: '' };
    roles: string[] = ['ADMIN', 'UTILISATEUR', 'RESPONSABLE'];
    states: string[] = ['Active', 'Inactive'];
    utilisateurId: string | null = null;
    @ViewChild('utilisateurForm') utilisateurForm!: NgForm;
    accountTypeInvalid: boolean = true;
    stateInvalid: boolean = true;
    saveDisabled: boolean = true;
  
    constructor(
      private utilisateurService: UtilisateurService,
      private route: ActivatedRoute,
      private router: Router,
      private el: ElementRef,
      private fb: FormBuilder,
      private snackBar: MatSnackBar,
      private emailService: EmailService,
      private notifService: NotifService,
      @Inject(MAT_DIALOG_DATA) public data: any,
      public dialogRef: MatDialogRef<AddUtilisateurModalComponent>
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
        this.utilisateurId = params.get('id');
        if (this.utilisateurId != null && this.utilisateurId != 'new') {
          this.displayutilisateur(Number(this.utilisateurId));
        }
        console.log(this.utilisateurId);
      });
    }
  
    displayutilisateur(id: number) {
      this.utilisateurService.getUtilisateurById(id).subscribe((res) => { this.utilisateur = res; });
    }
  
    saveutilisateur() {
      if (this.utilisateur?.id) {
        this.updateutilisateur(this.utilisateur?.id);
      } else {
        this.addutilisateur();
      }
    }
  
    addutilisateur(): void {
      this.utilisateurService.getAllUtilisateur().subscribe((utilisateurs) => {
        const emailExists = utilisateurs.some((emp) => emp.email === this.utilisateur.email);
        const usernameExists = utilisateurs.some((emp) => emp.prenom === this.utilisateur.prenom);
  
        if (emailExists || usernameExists) {
          this.snackBar.open('Email or username already exists!', 'Close', {
            duration: 3000,
            verticalPosition: 'top',
          });
        } else {
          this.utilisateurService.addUtilisateur(this.utilisateur).subscribe((res) => {
            this.sendWelcomeEmail(this.utilisateur.email!, this.utilisateur.prenom!, this.utilisateur.password!);
            window.location.reload();
          });
          this.dialogRef.close();
        }
      });
    }
  
    updateutilisateur(id: number) {
      this.utilisateurService.editUtilisateur(id, this.utilisateur).subscribe((res) => {
        console.log(res);
        this.router.navigate(['/utilisateur']);
      });
    }
  
    checkFormValidity() {
      this.accountTypeInvalid = this.utilisateurForm.controls['role'].invalid && this.utilisateurForm.controls['role'].touched;
    }
  
    closeDialog(): void {
      this.dialogRef.close();
    }
  
    sendWelcomeEmail(email: string, username: string, password: string) {
      const to: string[] = [email];
      const cc: string[] = [];
      const subject = "Welcome to Our Company!";
      const body = `Dear ${username},\n\nYour account has been successfully created. Here are your login details:\n\nEmail: ${email}\nPassword: ${password}\n\nPlease keep this information secure.\n\nBest regards,\nAdmin`;
  
      this.emailService.sendEmail(to, cc, subject, body).subscribe(
        response => {
          console.log('Email sent successfully', response);
          const newNotification: AppNotification = {
            date_envoi: new Date().toISOString().split('T')[0],
            heure: new Date().toLocaleTimeString(),
            type: 'Email',
            titre: subject,
            message: body
          };
          this.notifService.addNotification(newNotification).subscribe(
            notifResponse => {
              console.log('Notification stored successfully', notifResponse);
            },
            notifError => {
              console.error('Error storing notification', notifError);
            }
          );
        },
        error => {
          console.error('Error sending email', error);
        }
      );
    }
  

    hasUpperCase(str?: string): boolean {
      return str ? /[A-Z]/.test(str) : false;
    }
    
    hasLowerCase(str?: string): boolean {
      return str ? /[a-z]/.test(str) : false;
    }
    
    hasNumber(str?: string): boolean {
      return str ? /\d/.test(str) : false;
    }
    
    hasSpecialChar(str?: string): boolean {
      return str ? /[@$!%*?&]/.test(str) : false;
    }

// Fonction pour basculer la visibilité du mot de passe
togglePasswordVisibility(passwordInput: any) {
  const inputType = passwordInput.type;
  passwordInput.type = inputType === 'password' ? 'text' : 'password';
}
}
