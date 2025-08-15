import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Domaine } from 'src/app/private/model/Domaine';
import { DomaineService } from 'src/app/private/services/domaine.service';
import { AddDomaineComponent } from '../add-domaine/add-domaine.component';

@Component({
  selector: 'app-domaine',
  templateUrl: './domaine.component.html',
  styleUrls: ['./domaine.component.css']
})
export class DomaineComponent {
  domaineList: Domaine[] = [];
  filteredDomaineList: Domaine[] = [];
  searchText: string = '';
  selectedDomaine!: Domaine;
  sortField: string = 'libelle';
  sortDirection: 'asc' | 'desc' = 'asc';
  matchingUsernames: string[] = [];

  constructor(private domaineService: DomaineService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.displayDomaine();
  }

  displayDomaine() {
    this.domaineService.getAllDomaine().subscribe((res) => {
      this.domaineList = res;
      this.filteredDomaineList = [...res];
      this.sortData(); // Ajout du tri initial
    });
  }

  selectDomaine(domaine: any) {
    this.selectedDomaine = domaine;
  }

  deleteDomaine() {
    if (this.selectedDomaine.id) {
      this.domaineService
        .deleteDomaine(this.selectedDomaine.id)
        .subscribe((res) => {
          this.displayDomaine();
        });
    }
  }

  search(): void {
    if (this.searchText.trim() === '') {
      this.filteredDomaineList = [...this.domaineList];
    } else {
      this.filteredDomaineList = this.domaineList.filter(domaine => {
        const libelle = domaine.libelle ? domaine.libelle.toLowerCase() : '';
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
    this.filteredDomaineList.sort((a, b) => {
      const fieldA = a[this.sortField as keyof Domaine]?.toString().toLowerCase() || '';
      const fieldB = b[this.sortField as keyof Domaine]?.toString().toLowerCase() || '';

      return this.sortDirection === 'asc' 
        ? fieldA.localeCompare(fieldB) 
        : fieldB.localeCompare(fieldA);
    });
  }

  openAddDomaineModal(): void {
    const dialogRef = this.dialog.open(AddDomaineComponent, {
      width: '500px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.displayDomaine();
      }
    });
  }

  exportToCSV(): void {
    const headers = ['Nom du Domaine'];
    const data = this.filteredDomaineList.map(domaine => [domaine.libelle]);
    
    let csvContent = headers.join(',') + '\n';
    data.forEach(row => {
      csvContent += row.join(',') + '\n';
    });
  
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'domaines_export.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  openAddDomain(arg0: number|undefined, domaine: Domaine) {
    // Votre implémentation existante
  }
}