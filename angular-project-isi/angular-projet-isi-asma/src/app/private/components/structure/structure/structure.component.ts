import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Structure } from 'src/app/private/model/Structure';
import { StructureService } from 'src/app/private/services/structure.service';

@Component({
  selector: 'app-structure',
  templateUrl: './structure.component.html',
  styleUrls: ['./structure.component.css']
})
export class StructureComponent {
  openAddDomain(arg0: number|undefined,_t27: Structure) {
  throw new Error('Method not implemented.');
  }
        structureList: Structure[] =[];
        searchText: string ='';
        filteredstructureList : Structure[] = [];
        matchingUsernames: string[] = [];
      
        constructor(private structureService: StructureService,private dialog: MatDialog ){}
        ngOnInit(): void {
          this.displaystructure();
        }
      
        displaystructure() {
          this.structureService.getAllStructure().subscribe((res) => {
            this.structureList = res;
            this.filteredstructureList=res;
            console.log(res);
          });
        }
      
        selectedstructure!: Structure ;
      
        selectstructure(structure: any) {
          this.selectedstructure = structure;
          console.log()
        }
        
      
        deletestructure(){
          if (this.selectedstructure.id){
            this.structureService
            .deleteStructure(this.selectedstructure.id)
            .subscribe((res) => {
              console.log(res);
              this.displaystructure();
            });
          }
        }
      
        search(): void {
          // Filtrer la liste d'employés en fonction du texte de recherche
          if (this.searchText.trim() === '') {
            // Si le champ de recherche est vide, réinitialiser filteredstructureList avec structureList
            this.filteredstructureList = this.structureList;
          } else {
            // Sinon, appliquer la recherche normalement
            this.filteredstructureList = this.structureList.filter(structure => {
              // Vérifier si structure.firstName, structure.lastName et structure.email ne sont pas undefined
              const libelle = structure.libelle ? structure.libelle.toLowerCase() : '';        
              // Rechercher le texte dans firstName, lastName et email
              return (
                libelle.includes(this.searchText.toLowerCase()) 
              );
            });
          }console.log('Filtered structure List:', this.filteredstructureList);
        }
      

}
