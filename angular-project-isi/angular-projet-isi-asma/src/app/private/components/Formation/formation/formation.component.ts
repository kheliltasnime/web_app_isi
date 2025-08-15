import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Formation } from 'src/app/private/model/Formation';
import { FormationService } from 'src/app/private/services/Formation.service';
import { AddFormationComponent } from '../add-formation/add-formation.component';
import { EditFormationComponent } from '../edit-formation/edit-formation.component';

@Component({
  selector: 'app-formation',
  templateUrl: './formation.component.html',
  styleUrls: ['./formation.component.css']
})
export class FormationComponent implements AfterViewInit {
  formationList: Formation[] = [];
  searchText: string = '';
  filteredformationList: Formation[] = [];
  selectedformation!: Formation;
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 1;
  sortDirection: { [key: number]: 'asc' | 'desc' } = {};

  @ViewChild('searchInput') searchInput!: ElementRef;

  constructor(
    private formationService: FormationService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.displayformation();
  }

  ngAfterViewInit(): void {
    // Focus sur le champ de recherche après le chargement de la vue
    this.searchInput.nativeElement;
  }

  displayformation() {
    this.formationService.getAllFormation().subscribe(
      (res) => {
        console.log('Données reçues:', res);
        this.formationList = res.map(formation => ({
          ...formation,
          domaineLibelle: formation.domaine?.libelle || 'Non spécifié'
        }));
        this.filteredformationList = [...this.formationList];
        this.calculateTotalPages();
      },
      (error) => {
        console.error('Erreur lors du chargement:', error);
      }
    );
  }

  calculateTotalPages() {
    this.totalPages = Math.ceil(this.filteredformationList.length / this.itemsPerPage);
    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages > 0 ? this.totalPages : 1;
    }
  }

  get paginatedItems(): Formation[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredformationList.slice(startIndex, startIndex + this.itemsPerPage);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  selectformation(formation: Formation) {
    this.selectedformation = formation;
  }

  deleteformation() {
    if (this.selectedformation.id) {
      this.formationService.deleteFormation(this.selectedformation.id).subscribe(
        () => {
          this.displayformation();
        },
        (error) => {
          console.error('Erreur lors de la suppression:', error);
        }
      );
    }
  }

  search(): void {
    if (this.searchText.trim() === '') {
      this.filteredformationList = [...this.formationList];
    } else {
      const searchTerm = this.searchText.toLowerCase();
      this.filteredformationList = this.formationList.filter(formation => {
        return (
          formation.titre?.toLowerCase().includes(searchTerm) ||
          formation.domaine?.libelle?.toLowerCase().includes(searchTerm) ||
          formation.annee?.toString().includes(searchTerm) ||
          formation.budget?.toString().includes(searchTerm)
        );
      });
    }
    this.currentPage = 1;
    this.calculateTotalPages();
  }

  getSortIcon(columnIndex: number): string {
    if (!this.sortDirection[columnIndex]) {
      return 'unfold_more';
    }
    return this.sortDirection[columnIndex] === 'asc' ? 'arrow_downward' : 'arrow_upward';
  }

  sortTable(columnIndex: number) {
    // Toggle sort direction
    if (!this.sortDirection[columnIndex] || this.sortDirection[columnIndex] === 'desc') {
      this.sortDirection[columnIndex] = 'asc';
    } else {
      this.sortDirection[columnIndex] = 'desc';
    }
  
    this.filteredformationList.sort((a, b) => {
      // Helper function to get comparable values
      const getValue = (formation: Formation): string | number => {
        switch (columnIndex) {
          case 1: // Titre
            return formation.titre?.toLowerCase() || '';
          case 2: // Domaine
            return formation.domaine?.libelle?.toLowerCase() || '';
          case 3: // Année
            return formation.annee || 0;
          case 4: // Budget
            return formation.budget || 0;
          default:
            return '';
        }
      };
  
      const valueA = getValue(a);
      const valueB = getValue(b);
  
      if (valueA < valueB) {
        return this.sortDirection[columnIndex] === 'asc' ? -1 : 1;
      }
      if (valueA > valueB) {
        return this.sortDirection[columnIndex] === 'asc' ? 1 : -1;
      }
      return 0;
    });
  
    // Reset other columns' sort directions
    Object.keys(this.sortDirection).forEach(key => {
      const numKey = +key;
      if (numKey !== columnIndex) {
        delete this.sortDirection[numKey];
      }
    });
  }

  updateSortIcons(activeColumn: number) {
    const icons = document.querySelectorAll('.sort-icon');
    icons.forEach((icon, index) => {
      const materialIcon = icon as HTMLElement;
      if (index === activeColumn) {
        materialIcon.textContent = this.sortDirection[index] === 'asc' ? 'arrow_downward' : 'arrow_upward';
      } else {
        materialIcon.textContent = 'unfold_more';
      }
    });
  }

  openAddformationModal(): void {
    const dialogRef = this.dialog.open(AddFormationComponent, {
      width: '500px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.displayformation();
      }
    });
  }

  openAddEditformationModal(formationId: any, formation: Formation): void {
    const dialogRef = this.dialog.open(EditFormationComponent, {
      width: '500px',
      data: { formationId, formation }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.displayformation();
      }
    });
  }
}