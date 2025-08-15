import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Profile } from 'src/app/private/model/Profile';
import { ProfileService } from 'src/app/private/services/profile.service';
import { AddProfileComponent } from '../add-profile/add-profile.component';

@Component({
  selector: 'app-profil',
  templateUrl: './profil.component.html',
  styleUrls: ['./profil.component.css']
})
export class ProfilComponent {
    profileList: Profile[] = [];
    filteredProfileList: Profile[] = [];
    searchText: string = '';
    selectedProfile!: Profile;
    sortField: string = 'libelle';
    sortDirection: 'asc' | 'desc' = 'asc';
    matchingUsernames: string[] = [];
  
    constructor(private ProfileService: ProfileService, private dialog: MatDialog) {}
  
    ngOnInit(): void {
      this.displayProfile();
    }
  
    displayProfile() {
      this.ProfileService.getAllProfile().subscribe((res) => {
        this.profileList = res;
        this.filteredProfileList = [...res];
        this.sortData(); // Ajout du tri initial
      });
    }
  
    selectProfile(Profile: any) {
      this.selectedProfile = Profile;
    }
  
    deleteProfile() {
      if (this.selectedProfile.id) {
        this.ProfileService
          .deleteProfile(this.selectedProfile.id)
          .subscribe((res) => {
            this.displayProfile();
          });
      }
    }
  
    search(): void {
      if (this.searchText.trim() === '') {
        this.filteredProfileList = [...this.profileList];
      } else {
        this.filteredProfileList = this.profileList.filter(Profile => {
          const libelle = Profile.libelle ? Profile.libelle.toLowerCase() : '';
          return libelle.includes(this.searchText.toLowerCase());
        });
      }
      this.sortData(); // Ajout du tri après recherche
    }
  
    // NOUVELLE METHODE: Gestion du tri
    toggleSort(field: string): void {
      if (this.sortField === field) {
        this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
      } else {
        this.sortField = field;
        this.sortDirection = 'asc';
      }
      this.sortData();
    }
  
    // NOUVELLE METHODE: Tri des données
    private sortData(): void {
      this.filteredProfileList.sort((a, b) => {
        const fieldA = a[this.sortField as keyof Profile]?.toString().toLowerCase() || '';
        const fieldB = b[this.sortField as keyof Profile]?.toString().toLowerCase() || '';
  
        return this.sortDirection === 'asc' 
          ? fieldA.localeCompare(fieldB) 
          : fieldB.localeCompare(fieldA);
      });
    }
  
    openAddProfileModal(): void {
      const dialogRef = this.dialog.open(AddProfileComponent, {
        width: '500px'
      });
  
      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          this.displayProfile();
        }
      });
    }
  
    exportToCSV(): void {
      const headers = ['Nom du Profile'];
      const data = this.filteredProfileList.map(Profile => [Profile.libelle]);
      
      let csvContent = headers.join(',') + '\n';
      data.forEach(row => {
        csvContent += row.join(',') + '\n';
      });
    
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'Profiles_export.csv');
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  
    openAddDomain(arg0: number|undefined, Profile: Profile) {
      // Votre implémentation existante
    }
  }