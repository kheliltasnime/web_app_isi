import { Component, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Utilisateur } from 'src/app/private/model/Utilisateur';
import { UtilisateurService } from 'src/app/private/services/utilisateur.service';
import { AddUtilisateurModalComponent } from '../add-utilisateur-modal/add-utilisateur-modal/add-utilisateur-modal.component';
import { EditUtilisateurModalComponent } from '../edit-utilisateur-modal/edit-utilisateur-modal/edit-utilisateur-modal.component';

@Component({
  selector: 'app-utilisateur',
  templateUrl: './utilisateur.component.html',
  styleUrls: ['./utilisateur.component.css']
})
export class UtilisateurComponent implements OnInit, AfterViewInit {
  utilisateurList: Utilisateur[] = [];
  searchText: string = '';
  filteredutilisateurList: Utilisateur[] = [];
  matchingUsernames: string[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 1;
  sortDirection: { [key: number]: 'asc' | 'desc' } = {};
  selectedRole: string = 'all';
  availableRoles: string[] = [];

  @ViewChild('searchInput') searchInput!: ElementRef;

  constructor(private utilisateurService: UtilisateurService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.displayutilisateur();
  }

  ngAfterViewInit(): void {
    this.searchInput.nativeElement;
  }

  displayutilisateur() {
    this.utilisateurService.getAllUtilisateur().subscribe((res) => {
      this.utilisateurList = res;
      this.filteredutilisateurList = [...res];
      
      // Extraire les rôles uniques
      this.availableRoles = [...new Set(res.map(u => u.role))].filter(role => role) as string[];
      this.availableRoles.unshift('all');
      
      this.calculateTotalPages();
    });
  }

  calculateTotalPages() {
    this.totalPages = Math.ceil(this.filteredutilisateurList.length / this.itemsPerPage);
    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages > 0 ? this.totalPages : 1;
    }
  }

  get paginatedItems(): Utilisateur[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredutilisateurList.slice(startIndex, startIndex + this.itemsPerPage);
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

  selectedutilisateur!: Utilisateur;

  selectutilisateur(utilisateur: any) {
    this.selectedutilisateur = utilisateur;
  }

  deleteutilisateur() {
    if (this.selectedutilisateur.id) {
      this.utilisateurService
        .deleteUtilisateur(this.selectedutilisateur.id)
        .subscribe((res) => {
          this.displayutilisateur();
        });
    }
  }

  filterByRole() {
    if (this.selectedRole === 'all') {
      this.filteredutilisateurList = [...this.utilisateurList];
    } else {
      this.filteredutilisateurList = this.utilisateurList.filter(
        utilisateur => utilisateur.role === this.selectedRole
      );
    }
    
    if (this.searchText.trim() !== '') {
      this.search();
    } else {
      this.currentPage = 1;
      this.calculateTotalPages();
    }
  }

  search(): void {
    let filteredList = [...this.utilisateurList];
    
    if (this.selectedRole !== 'all') {
      filteredList = filteredList.filter(u => u.role === this.selectedRole);
    }
    
    if (this.searchText.trim() === '') {
      this.filteredutilisateurList = filteredList;
    } else {
      const searchTerm = this.searchText.trim().toLowerCase();
      const searchTermNumber = Number(searchTerm);
  
      this.filteredutilisateurList = filteredList.filter(utilisateur => {
        const firstName = utilisateur.nom ? utilisateur.nom.toLowerCase() : '';
        const lastName = utilisateur.prenom ? utilisateur.prenom.toLowerCase() : '';
        const email = utilisateur.email ? utilisateur.email.toLowerCase() : '';
        const login = utilisateur.login ? utilisateur.login.toLowerCase() : '';
        const role = utilisateur.role ? utilisateur.role.toLowerCase() : '';
        const telephoneStr = utilisateur.telephone ? utilisateur.telephone.toString() : '';
  
        return (
          firstName.includes(searchTerm) ||
          lastName.includes(searchTerm) ||
          email.includes(searchTerm) ||
          login.includes(searchTerm) ||
          role.includes(searchTerm) ||
          telephoneStr.includes(searchTerm) ||
          (utilisateur.telephone === searchTermNumber)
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

    this.filteredutilisateurList.sort((a, b) => {
      let valueA: any;
      let valueB: any;

      switch (columnIndex) {
        case 1: // Login
          valueA = a.login ? a.login.toLowerCase() : '';
          valueB = b.login ? b.login.toLowerCase() : '';
          break;
        case 2: // Nom
          valueA = a.nom ? a.nom.toLowerCase() : '';
          valueB = b.nom ? b.nom.toLowerCase() : '';
          break;
        case 3: // Prénom
          valueA = a.prenom ? a.prenom.toLowerCase() : '';
          valueB = b.prenom ? b.prenom.toLowerCase() : '';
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

  openAddutilisateurModal(): void {
    const dialogRef = this.dialog.open(AddUtilisateurModalComponent, {
      width: '500px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.displayutilisateur();
      }
    });
  }

  openAddEditutilisateurModal(utilisateurId: any, utilisateur: any): void {
    const dialogRef = this.dialog.open(EditUtilisateurModalComponent, {
      width: '500px',
      data: { utilisateurId, utilisateur }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.displayutilisateur();
      }
    });
  }
}