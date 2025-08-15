import { Routes } from '@angular/router';
import { DashboardComponent } from 'src/app/private/components/dashboard/dashboard.component';
import { DomaineComponent } from 'src/app/private/components/domaine/domaine/domaine.component';
import { EmployeurComponent } from 'src/app/private/components/employeur/employeur/employeur.component';
import { FormateurComponent } from 'src/app/private/components/Formateur/formateur/formateur.component';
import { FormationComponent } from 'src/app/private/components/Formation/formation/formation.component';
import { InscriptionComponent } from 'src/app/private/components/inscription/inscription.component';
import { ParticipantComponent } from 'src/app/private/components/participant/participant/participant.component';
import { ProfileComponent } from 'src/app/private/components/profile/profile.component';
import { ProfilComponent } from 'src/app/private/components/profile_utilisateur/profil/profil.component';
import { SettingsComponent } from 'src/app/private/components/settings/settings.component';
import { StructCentraleComponent } from 'src/app/private/components/StructCentrale/struct-centrale/struct-centrale.component';
import { StructRegionaleComponent } from 'src/app/private/components/StructRegionale/struct-regionale/struct-regionale.component';
import { StructureComponent } from 'src/app/private/components/structure/structure/structure.component';
import { UtilisateurComponent } from 'src/app/private/components/utilisateur/utilisateur/utilisateur.component';
export const AdminLayoutRoutes: Routes = [
    { path: 'dashboard',      component: DashboardComponent},
    { path: 'profile',   component: ProfileComponent},
    { path: 'settings',   component: SettingsComponent},
    { path: 'utilisateur',      component: UtilisateurComponent,},
    { path: 'domaine',      component: DomaineComponent,},
    { path: 'structure',      component: StructureComponent,},
    { path: 'profil',      component: ProfilComponent,},
    { path: 'employeur',      component: EmployeurComponent,},
    { path: 'formateur',      component: FormateurComponent,},
    { path: 'formation',      component: FormationComponent,},
    { path: 'participant',      component: ParticipantComponent,},
    { path: 'inscription',      component: InscriptionComponent,},
    { path: 'structRegionale',      component: StructRegionaleComponent,},
    { path: 'structCentrale',      component: StructCentraleComponent,},

];
