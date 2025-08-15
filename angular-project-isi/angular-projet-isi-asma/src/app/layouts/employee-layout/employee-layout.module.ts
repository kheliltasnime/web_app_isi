import { NgModule } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AdminLayoutRoutes } from './employee-layout.routing';
import { DashboardComponent } from 'src/app/private/components/dashboard/dashboard.component';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { NgxMaterialTimepickerModule } from 'ngx-material-timepicker';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { CalendarDateFormatter, CalendarModule, CalendarNativeDateFormatter, DateAdapter, DateFormatterParams } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialogModule } from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';
import {MatRippleModule} from '@angular/material/core';
import {MatTooltipModule} from '@angular/material/tooltip';
import {MatSelectModule} from '@angular/material/select';
import { ProfileComponent } from 'src/app/private/components/profile/profile.component';
import { SettingsComponent } from 'src/app/private/components/settings/settings.component';
import { MatAutocomplete, MatAutocompleteModule } from '@angular/material/autocomplete'
import { DatePipe } from '@angular/common'; 
import { UtilisateurComponent } from 'src/app/private/components/utilisateur/utilisateur/utilisateur.component';
import { AddUtilisateurModalComponent } from 'src/app/private/components/utilisateur/add-utilisateur-modal/add-utilisateur-modal/add-utilisateur-modal.component';
import { EditUtilisateurModalComponent } from 'src/app/private/components/utilisateur/edit-utilisateur-modal/edit-utilisateur-modal/edit-utilisateur-modal.component';
import { DomaineComponent } from 'src/app/private/components/domaine/domaine/domaine.component';
import { AddDomaineComponent } from 'src/app/private/components/domaine/add-domaine/add-domaine.component';
import { StructureComponent } from 'src/app/private/components/structure/structure/structure.component';
import { ProfilComponent } from 'src/app/private/components/profile_utilisateur/profil/profil.component';
import { AddProfileComponent } from 'src/app/private/components/profile_utilisateur/add-profile/add-profile.component';
import { EmployeurComponent } from 'src/app/private/components/employeur/employeur/employeur.component';
import { AddEmployeurComponent } from 'src/app/private/components/employeur/add-employeur/add-employeur.component';
import { FormateurComponent } from 'src/app/private/components/Formateur/formateur/formateur.component';
import { AddFormateurModalComponent } from 'src/app/private/components/Formateur/add-formateur-modal/add-formateur-modal.component';
import { EditFormateurModalComponent } from 'src/app/private/components/Formateur/edit-formateur-modal/edit-formateur-modal.component';
import { FormationComponent } from 'src/app/private/components/Formation/formation/formation.component';
import { AddFormationComponent } from 'src/app/private/components/Formation/add-formation/add-formation.component';
import { EditFormationComponent } from 'src/app/private/components/Formation/edit-formation/edit-formation.component';
import { ParticipantComponent } from 'src/app/private/components/participant/participant/participant.component';
import { AddParticipantComponent } from 'src/app/private/components/participant/add-participant/add-participant.component';
import { EditParticipantComponent } from 'src/app/private/components/participant/edit-participant/edit-participant.component';
import { AddInscriptionComponent } from 'src/app/private/components/inscription/add-inscription/add-inscription.component';
import { StructCentraleComponent } from 'src/app/private/components/StructCentrale/struct-centrale/struct-centrale.component';
import { AddStructCentraleComponent } from 'src/app/private/components/StructCentrale/add-struct-centrale/add-struct-centrale.component';
import { StructRegionaleComponent } from 'src/app/private/components/StructRegionale/struct-regionale/struct-regionale.component';
import { AddStructRegionaleComponent } from 'src/app/private/components/StructRegionale/add-struct-regionale/add-struct-regionale.component';
import { InscriptionComponent } from 'src/app/private/components/inscription/inscription.component';
@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(AdminLayoutRoutes),
    FormsModule,
    HttpClientModule,
    MatDatepickerModule,
    MatInputModule,
    NgxMaterialTimepickerModule,
    MatCheckboxModule,
    CalendarModule.forRoot({ provide: DateAdapter, useFactory: adapterFactory }),
    ReactiveFormsModule,
    MatFormFieldModule,
    MatDialogModule,
    MatButtonModule,
    MatRippleModule,
    MatSelectModule,
    MatTooltipModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
   
  ],
  declarations: [
     DashboardComponent,
     ProfileComponent,
     SettingsComponent,
     UtilisateurComponent,
     AddUtilisateurModalComponent,
     EditUtilisateurModalComponent,
     DomaineComponent,
     AddDomaineComponent,
     StructureComponent,
     ProfilComponent,
     AddProfileComponent,
     EmployeurComponent,
     AddEmployeurComponent,
     FormateurComponent,
     AddFormateurModalComponent,
     EditFormateurModalComponent,
     FormationComponent,
     AddFormationComponent,
     EditFormationComponent,
     ParticipantComponent,
     AddParticipantComponent,
     EditParticipantComponent,
     InscriptionComponent,
     AddInscriptionComponent,
     StructCentraleComponent,
     AddStructCentraleComponent,
     StructRegionaleComponent,
     AddStructRegionaleComponent,
  ],
  providers: [
    DatePipe // Ajoutez cette ligne
  ],
})

export class AdminLayoutModule {}
