import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Employeur } from 'src/app/private/model/employeur';
import { EmployeurService } from 'src/app/private/services/employeur.service';
import { AddEmployeurComponent } from '../add-employeur/add-employeur.component';

@Component({
  selector: 'app-employeur',
  templateUrl: './employeur.component.html',
  styleUrls: ['./employeur.component.css']
})
export class EmployeurComponent {
  EmployeurList: Employeur[] = [];
  filteredEmployeurList: Employeur[] = [];
  searchText: string = '';
  selectedEmployeur!: Employeur;
  sortField: string = 'nomEmployeur';
  sortDirection: 'asc' | 'desc' = 'asc';
  matchingUsernames: string[] = [];

  constructor(private EmployeurService: EmployeurService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.displayEmployeur();
  }

  displayEmployeur() {
    this.EmployeurService.getAllEmployeur().subscribe((res) => {
      this.EmployeurList = res;
      this.filteredEmployeurList = [...res];
      this.sortData(); // Ajout du tri initial
    });
  }

  selectEmployeur(Employeur: any) {
    this.selectedEmployeur = Employeur;
  }

  deleteEmployeur() {
    if (this.selectedEmployeur.id) {
      this.EmployeurService
        .deleteEmployeur(this.selectedEmployeur.id)
        .subscribe((res) => {
          this.displayEmployeur();
        });
    }
  }

  search(): void {
    if (this.searchText.trim() === '') {
      this.filteredEmployeurList = [...this.EmployeurList];
    } else {
      this.filteredEmployeurList = this.EmployeurList.filter(Employeur => {
        const nomEmployeur = Employeur.nomEmployeur ? Employeur.nomEmployeur.toLowerCase() : '';
        return nomEmployeur.includes(this.searchText.toLowerCase());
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
    this.filteredEmployeurList.sort((a, b) => {
      const fieldA = a[this.sortField as keyof Employeur]?.toString().toLowerCase() || '';
      const fieldB = b[this.sortField as keyof Employeur]?.toString().toLowerCase() || '';

      return this.sortDirection === 'asc' 
        ? fieldA.localeCompare(fieldB) 
        : fieldB.localeCompare(fieldA);
    });
  }

  openAddEmployeurModal(): void {
    const dialogRef = this.dialog.open(AddEmployeurComponent, {
      width: '500px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.displayEmployeur();
      }
    });
  }

  exportToCSV(): void {
    const headers = ['Nom du Employeur'];
    const data = this.filteredEmployeurList.map(Employeur => [Employeur.nomEmployeur]);
    
    let csvContent = headers.join(',') + '\n';
    data.forEach(row => {
      csvContent += row.join(',') + '\n';
    });
  
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'Employeurs_export.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  openAddDomain(arg0: number|undefined, Employeur: Employeur) {
    // Votre implémentation existante
  }
}
