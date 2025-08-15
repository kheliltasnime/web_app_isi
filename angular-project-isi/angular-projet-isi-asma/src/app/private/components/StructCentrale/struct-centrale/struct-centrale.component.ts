import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { StructCentrale } from 'src/app/private/model/StructCentrale';
import { StructCentraleService } from 'src/app/private/services/StructCentrale.service';
import { AddStructCentraleComponent } from '../add-struct-centrale/add-struct-centrale.component';

@Component({
  selector: 'app-struct-centrale',
  templateUrl: './struct-centrale.component.html',
  styleUrls: ['./struct-centrale.component.css']
})
export class StructCentraleComponent {
  openAddDomain(arg0: number|undefined,_t27: StructCentrale) {
  throw new Error('Method not implemented.');
  }
        StructCentraleList: StructCentrale[] =[];
        searchText: string ='';
        filteredStructCentraleList : StructCentrale[] = [];
        matchingUsernames: string[] = [];
      
        constructor(private StructCentraleService: StructCentraleService,private dialog: MatDialog ){}
        ngOnInit(): void {
          this.displayStructCentrale();
        }
      
        displayStructCentrale() {
          this.StructCentraleService.getAllStructCentrale().subscribe((res) => {
            this.StructCentraleList = res;
            this.filteredStructCentraleList=res;
            console.log(res);
          });
        }
      
        selectedStructCentrale!: StructCentrale ;
      
        selectStructCentrale(StructCentrale: any) {
          this.selectedStructCentrale = StructCentrale;
          console.log()
        }
        
      
        deleteStructCentrale(){
          if (this.selectedStructCentrale.id){
            this.StructCentraleService
            .deleteStructCentrale(this.selectedStructCentrale.id)
            .subscribe((res) => {
              console.log(res);
              this.displayStructCentrale();
            });
          }
        }
      
        search(): void {
          // Filtrer la liste d'employés en fonction du texte de recherche
          if (this.searchText.trim() === '') {
            // Si le champ de recherche est vide, réinitialiser filteredStructCentraleList avec StructCentraleList
            this.filteredStructCentraleList = this.StructCentraleList;
          } else {
            // Sinon, appliquer la recherche normalement
            this.filteredStructCentraleList = this.StructCentraleList.filter(StructCentrale => {
              // Vérifier si StructCentrale.firstName, StructCentrale.lastName et StructCentrale.email ne sont pas undefined
              const libelle = StructCentrale.libelle ? StructCentrale.libelle.toLowerCase() : '';        
              // Rechercher le texte dans firstName, lastName et email
              return (
                libelle.includes(this.searchText.toLowerCase()) 
              );
            });
          }console.log('Filtered StructCentrale List:', this.filteredStructCentraleList);
        }
      
        
        openAddStructCentraleModal(): void {
          const dialogRef = this.dialog.open(AddStructCentraleComponent, {
            width: '500px',
            // Add any other configuration options here
          });
      
          dialogRef.afterClosed().subscribe(result => {
            console.log('The dialog was closed');
            // Add logic to handle modal close if needed
          });
        }

        exportToCSV(): void {
          // Préparer les données CSV
          const headers = ['Nom du StructCentrale']; // En-têtes
          const data = this.filteredStructCentraleList.map(StructCentrale => [StructCentrale.libelle]); // Données
          
          // Créer le contenu CSV
          let csvContent = headers.join(',') + '\n'; // Ajouter les en-têtes
          data.forEach(row => {
            csvContent += row.join(',') + '\n'; // Ajouter chaque ligne
          });
        
          // Créer et télécharger le fichier
          const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.setAttribute('href', url);
          link.setAttribute('download', 'StructCentrales_export.csv');
          link.style.visibility = 'hidden';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }

}
