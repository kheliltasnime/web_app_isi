import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Formateur } from 'src/app/private/model/Formateur';
import { FormateurService } from 'src/app/private/services/Formateur.service';
import { AddFormateurModalComponent } from '../add-formateur-modal/add-formateur-modal.component';
import { EditFormateurModalComponent } from '../edit-formateur-modal/edit-formateur-modal.component';

@Component({
  selector: 'app-formateur',
  templateUrl: './formateur.component.html',
  styleUrls: ['./formateur.component.css']
})
export class FormateurComponent implements AfterViewInit {
  formateurList: Formateur[] = [];
  searchText: string = '';
  filteredformateurList: Formateur[] = [];
  matchingUsernames: string[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 1;
  sortDirection: { [key: number]: 'asc' | 'desc' } = {};

  @ViewChild('searchInput') searchInput!: ElementRef;

  constructor(private formateurService: FormateurService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.displayformateur();
  }

  ngAfterViewInit(): void {
    // Focus sur le champ de recherche après le chargement de la vue
    this.searchInput.nativeElement;
  }

  displayformateur() {
    this.formateurService.getAllFormateur().subscribe((res) => {
      this.formateurList = res;
      this.filteredformateurList = [...res];
      this.calculateTotalPages();
      console.log(res);
    });
  }

  calculateTotalPages() {
    this.totalPages = Math.ceil(this.filteredformateurList.length / this.itemsPerPage);
    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages > 0 ? this.totalPages : 1;
    }
  }

  get paginatedItems(): Formateur[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredformateurList.slice(startIndex, startIndex + this.itemsPerPage);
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

  selectedformateur!: Formateur;

  selectformateur(formateur: any) {
    this.selectedformateur = formateur;
    console.log()
  }

  deleteformateur() {
    if (this.selectedformateur.id) {
      this.formateurService
        .deleteFormateur(this.selectedformateur.id)
        .subscribe((res) => {
          console.log(res);
          this.displayformateur();
        });
    }
  }

  search(): void {
    if (this.searchText.trim() === '') {
      this.filteredformateurList = [...this.formateurList];
    } else {
      const searchTerm = this.searchText.trim().toLowerCase();
      const searchTermNumber = Number(searchTerm); // Conversion en nombre

      this.filteredformateurList = this.formateurList.filter(formateur => {
        const firstName = formateur.nom ? formateur.nom.toLowerCase() : '';
        const lastName = formateur.prenom ? formateur.prenom.toLowerCase() : '';
        const email = formateur.email ? formateur.email.toLowerCase() : '';
        
        // Conversion du téléphone en string pour la recherche
        const telephoneStr = formateur.telephone ? formateur.telephone.toString() : '';

        return (
          firstName.includes(searchTerm) ||
          lastName.includes(searchTerm) ||
          email.includes(searchTerm) ||
          telephoneStr.includes(searchTerm) || // Recherche textuelle dans le numéro
          (formateur.telephone === searchTermNumber) // Recherche exacte par nombre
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
    // Si la colonne n'est pas encore triée ou est triée en 'desc', triez en 'asc'
    if (!this.sortDirection[columnIndex] || this.sortDirection[columnIndex] === 'desc') {
      this.sortDirection[columnIndex] = 'asc';
    } else {
      // Sinon, triez en 'desc'
      this.sortDirection[columnIndex] = 'desc';
    }

    this.filteredformateurList.sort((a, b) => {
      let valueA: any;
      let valueB: any;

      switch (columnIndex) {
        case 1: // Nom
          valueA = a.nom ? a.nom.toLowerCase() : '';
          valueB = b.nom ? b.nom.toLowerCase() : '';
          break;
        case 2: // Prénom
          valueA = a.prenom ? a.prenom.toLowerCase() : '';
          valueB = b.prenom ? b.prenom.toLowerCase() : '';
          break;
        case 3: // Email
          valueA = a.email ? a.email.toLowerCase() : '';
          valueB = b.email ? b.email.toLowerCase() : '';
          break;
        default:
          return 0;
      }

      if (valueA < valueB) {
        return this.sortDirection[columnIndex] === 'asc' ? -1 : 1;
      }
      if (valueA > valueB) {
        return this.sortDirection[columnIndex] === 'asc' ? 1 : -1;
      }
      return 0;
    });

    // Réinitialiser les autres colonnes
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

  openAddformateurModal(): void {
    const dialogRef = this.dialog.open(AddFormateurModalComponent, {
      width: '500px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.displayformateur();
      }
    });
  }

  openAddEditformateurModal(formateurId: any, formateur: any): void {
    const dialogRef = this.dialog.open(EditFormateurModalComponent, {
      width: '500px',
      data: { formateurId, formateur }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.displayformateur();
      }
    });
  }
}