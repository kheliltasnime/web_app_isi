import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { Inscription } from '../../model/Inscription';
import { InscriptionService } from '../../services/inscription.service';
import { MatDialog } from '@angular/material/dialog';
import { AddInscriptionComponent } from './add-inscription/add-inscription.component';

@Component({
  selector: 'app-inscription',
  templateUrl: './inscription.component.html',
  styleUrls: ['./inscription.component.css']
})
export class InscriptionComponent implements AfterViewInit{
    InscriptionList: Inscription[] = [];
    searchText: string = '';
    filteredInscriptionList: Inscription[] = [];
    selectedInscription!: Inscription;
    currentPage: number = 1;
    itemsPerPage: number = 10;
    totalPages: number = 1;
    sortDirection: { [key: number]: 'asc' | 'desc' } = {};
  
    @ViewChild('searchInput') searchInput!: ElementRef;
  
    constructor(
      private InscriptionService: InscriptionService,
      private dialog: MatDialog
    ) {}
  
    ngOnInit(): void {
      this.displayInscription();
    }
  
    ngAfterViewInit(): void {
      // Focus sur le champ de recherche après le chargement de la vue
      this.searchInput.nativeElement;
    }
  
    displayInscription() {
      this.InscriptionService.getAllInscription().subscribe(
        (res) => {
          console.log('Réponse du service:', res); // <-- Vérifiez ici
          if (res && res.length > 0) {
            this.InscriptionList = res.map(inscription => ({
              ...inscription,
              participantLibelle: inscription.participant?.prenom || 'Non spécifié',
              formationLibelle: inscription.formation?.titre || 'Non spécifié'
            }));
            this.filteredInscriptionList = [...this.InscriptionList];
          } else {
            console.warn("Aucune donnée reçue du service");
            this.InscriptionList = [];
            this.filteredInscriptionList = [];
          }
          this.calculateTotalPages();
        },
        (error) => {
          console.error('Erreur API:', error); // <-- Vérifiez les erreurs
        }
      );
    }
  
    calculateTotalPages() {
      this.totalPages = Math.ceil(this.filteredInscriptionList.length / this.itemsPerPage);
      if (this.currentPage > this.totalPages) {
        this.currentPage = this.totalPages > 0 ? this.totalPages : 1;
      }
    }
  
    get paginatedItems(): Inscription[] {
      const startIndex = (this.currentPage - 1) * this.itemsPerPage;
      return this.filteredInscriptionList.slice(startIndex, startIndex + this.itemsPerPage);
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
  
    selectInscription(Inscription: Inscription) {
      this.selectedInscription = Inscription;
    }
  
    deleteInscription() {
      if (this.selectedInscription.id) {
        this.InscriptionService.deleteInscription(this.selectedInscription.id).subscribe(
          () => {
            this.displayInscription();
          },
          (error) => {
            console.error('Erreur lors de la suppression:', error);
          }
        );
      }
    }
  
    search(): void {
      if (this.searchText.trim() === '') {
        this.filteredInscriptionList = [...this.InscriptionList];
      } else {
        const searchTerm = this.searchText.toLowerCase();
        this.filteredInscriptionList = this.InscriptionList.filter(Inscription => {
          return (
            Inscription.participant?.prenom?.toLowerCase().includes(searchTerm) ||
            Inscription.formation?.titre?.toLowerCase().includes(searchTerm) 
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
    
      this.filteredInscriptionList.sort((a, b) => {
        // Helper function to get comparable values
        const getValue = (Inscription: Inscription): string | number => {
          switch (columnIndex) {
            case 1: // participant
              return Inscription.participant?.prenom?.toLowerCase() || '';
            case 2: // participant
              return Inscription.formation?.titre?.toLowerCase() || '';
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
  
    openAddInscriptionModal(): void {
      const dialogRef = this.dialog.open(AddInscriptionComponent, {
        width: '500px'
      });
  
      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          this.displayInscription();
        }
      });
    }
  

}
