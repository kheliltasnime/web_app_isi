import { Component, ElementRef, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Participant } from 'src/app/private/model/Participant';
import { ParticipantService } from 'src/app/private/services/Participant.service';
import { AddParticipantComponent } from '../add-participant/add-participant.component';
import { EditParticipantComponent } from '../edit-participant/edit-participant.component';

@Component({
  selector: 'app-participant',
  templateUrl: './participant.component.html',
  styleUrls: ['./participant.component.css']
})
export class ParticipantComponent {
  ParticipantList: Participant[] = [];
  filteredParticipantList: Participant[] = [];
  searchText: string = '';
  selectedParticipant!: Participant;
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 1;
  sortDirection: { [key: number]: 'asc' | 'desc' } = {};
  
  // Propriétés pour les filtres
  selectedStructCentrale: string = '';
  selectedStructRegionale: string = '';
  structCentraleList: string[] = [];
  structRegionaleList: string[] = [];

  @ViewChild('searchInput') searchInput!: ElementRef;

  constructor(
    private ParticipantService: ParticipantService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.displayParticipant();
  }

  ngAfterViewInit(): void {
    this.searchInput.nativeElement;
  }

  displayParticipant() {
    this.ParticipantService.getAllParticipant().subscribe(
      (res) => {
        this.ParticipantList = res.map(Participant => ({
          ...Participant,
          structCentraleLibelle: Participant.structCentrale?.libelle || 'Non spécifié',
          structRegionaleLibelle: Participant.structRegionale?.region || 'Non spécifié',
          profileLibelle: Participant.profil?.libelle || 'Non spécifié'
        }));
        this.filteredParticipantList = [...this.ParticipantList];
        this.initializeFilterLists();
        this.calculateTotalPages();
      },
      (error) => {
        console.error('Erreur lors du chargement:', error);
      }
    );
  }

  initializeFilterLists() {
    // Récupérer toutes les structures centrales uniques
    this.structCentraleList = [...new Set(
      this.ParticipantList
        .map(p => p.structCentrale?.libelle)
        .filter(libelle => libelle !== undefined)
    )] as string[];

    // Récupérer toutes les structures régionales uniques
    this.structRegionaleList = [...new Set(
      this.ParticipantList
        .map(p => p.structRegionale?.region)
        .filter(region => region !== undefined)
    )] as string[];

    // Ajouter l'option "Tous" au début des listes
    this.structCentraleList.unshift('Toutes les structures centrales');
    this.structRegionaleList.unshift('Toutes les structures régionales');
  }

  applyFilters() {
    let filteredList = [...this.ParticipantList];

    // Filtre par structure centrale
    if (this.selectedStructCentrale && this.selectedStructCentrale !== 'Toutes les structures centrales') {
      filteredList = filteredList.filter(
        p => p.structCentrale?.libelle === this.selectedStructCentrale
      );
    }

    // Filtre par structure régionale
    if (this.selectedStructRegionale && this.selectedStructRegionale !== 'Toutes les structures régionales') {
      filteredList = filteredList.filter(
        p => p.structRegionale?.region === this.selectedStructRegionale
      );
    }

    this.filteredParticipantList = filteredList;
    this.currentPage = 1;
    this.calculateTotalPages();
  }

  calculateTotalPages() {
    this.totalPages = Math.ceil(this.filteredParticipantList.length / this.itemsPerPage);
    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages > 0 ? this.totalPages : 1;
    }
  }

  get paginatedItems(): Participant[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredParticipantList.slice(startIndex, startIndex + this.itemsPerPage);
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

  selectParticipant(Participant: Participant) {
    this.selectedParticipant = Participant;
  }

  deleteParticipant() {
    if (this.selectedParticipant.id) {
      this.ParticipantService.deleteParticipant(this.selectedParticipant.id).subscribe(
        () => {
          this.displayParticipant();
        },
        (error) => {
          console.error('Erreur lors de la suppression:', error);
        }
      );
    }
  }

  search(): void {
    if (this.searchText.trim() === '') {
      this.applyFilters(); // Utilise applyFilters au lieu de réinitialiser directement
    } else {
      const searchTerm = this.searchText.toLowerCase();
      let filteredList = [...this.ParticipantList];
      
      // Appliquer d'abord les filtres de structure si existants
      if (this.selectedStructCentrale && this.selectedStructCentrale !== 'Toutes les structures centrales') {
        filteredList = filteredList.filter(
          p => p.structCentrale?.libelle === this.selectedStructCentrale
        );
      }

      if (this.selectedStructRegionale && this.selectedStructRegionale !== 'Toutes les structures régionales') {
        filteredList = filteredList.filter(
          p => p.structRegionale?.region === this.selectedStructRegionale
        );
      }

      // Ensuite appliquer la recherche textuelle
      this.filteredParticipantList = filteredList.filter(Participant => {
        return (
          Participant.nom?.toLowerCase().includes(searchTerm) ||
          Participant.prenom?.toLowerCase().includes(searchTerm) ||
          Participant.email?.toLowerCase().includes(searchTerm) ||
          Participant.telephone?.toString().includes(searchTerm) ||
          Participant.structCentrale?.libelle?.toLowerCase().includes(searchTerm) ||
          Participant.structRegionale?.region?.toLowerCase().includes(searchTerm) ||
          Participant.profil?.libelle?.toLowerCase().includes(searchTerm)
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
    if (!this.sortDirection[columnIndex] || this.sortDirection[columnIndex] === 'desc') {
      this.sortDirection[columnIndex] = 'asc';
    } else {
      this.sortDirection[columnIndex] = 'desc';
    }
  
    this.filteredParticipantList.sort((a, b) => {
      const getValue = (Participant: Participant): string | number => {
        switch (columnIndex) {
          case 1: return Participant.nom?.toLowerCase() || '';
          case 2: return Participant.prenom?.toLowerCase() || '';
          case 3: return Participant.email?.toLowerCase() || '';
          case 4: return Participant.telephone || 0;
          case 5: return Participant.structCentrale?.libelle?.toLowerCase() || '';
          case 6: return Participant.structRegionale?.region?.toLowerCase() || '';
          case 7: return Participant.profil?.libelle?.toLowerCase() || '';
          default: return '';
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
  
    Object.keys(this.sortDirection).forEach(key => {
      const numKey = +key;
      if (numKey !== columnIndex) {
        delete this.sortDirection[numKey];
      }
    });
  }

  openAddParticipantModal(): void {
    const dialogRef = this.dialog.open(AddParticipantComponent, {
      width: '500px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.displayParticipant();
      }
    });
  }

  openAddEditParticipantModal(ParticipantId: any, Participant: Participant): void {
    const dialogRef = this.dialog.open(EditParticipantComponent, {
      width: '500px',
      data: { ParticipantId, Participant }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.displayParticipant();
      }
    });
  }
  getMin(current: number, total: number): number {
    return Math.min(current, total);
  }
}