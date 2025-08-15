import { Component, ElementRef, HostListener, Inject, ViewChild } from '@angular/core';
import { FormBuilder, NgForm } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { StructRegionale } from 'src/app/private/model/StructRegionale';
import { StructRegionaleService } from 'src/app/private/services/StructRegionale.service';

@Component({
  selector: 'app-add-struct-regionale',
  templateUrl: './add-struct-regionale.component.html',
  styleUrls: ['./add-struct-regionale.component.css']
})
export class AddStructRegionaleComponent {
  StructRegionale: StructRegionale = { region: '' }; // Initialisation garantie
  StructRegionaleId: string | null = null;
  @ViewChild('StructRegionaleForm') StructRegionaleForm!: NgForm;
  
  // Liste des régions tunisiennes valides
  readonly validRegions: string[] = [
    "ARIANA", "BEJA", "BEN AROUS", "BIZERTE", "GABES", "GAFSA", "JENDOUBA",
    "KAIROUAN", "KASSERINE", "KEBILI", "KEF", "MAHDIA", "MANOUBA", "MEDENINE",
    "MONASTIR", "NABEUL", "SFAX", "SIDI BOUZID", "SILIANA", "SOUSSE",
    "TATAOUINE", "TOZEUR", "TUNIS", "ZAGHOUAN"
  ];

  constructor(
    private StructRegionaleService: StructRegionaleService,
    private route: ActivatedRoute,
    private router: Router,
    private el: ElementRef,
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<AddStructRegionaleComponent>
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.StructRegionaleId = params.get('id');
      if (this.StructRegionaleId && this.StructRegionaleId !== 'new') {
        this.displayStructRegionale(Number(this.StructRegionaleId));
      }
    });
  }

  displayStructRegionale(id: number): void {
    this.StructRegionaleService.getStructRegionaleById(id).subscribe({
      next: (res) => {
        if (res) {
          this.StructRegionale = res;
        }
      },
      error: (err) => {
        console.error('Error loading regional structure:', err);
      }
    });
  }

  saveStructRegionale(): void {
    if (!this.StructRegionale?.region) {
      this.showErrorSnackbar('Veuillez saisir une région');
      return;
    }

    const region = this.StructRegionale.region.toUpperCase().trim();
    
    if (!this.isValidRegion(region)) {
      this.showErrorSnackbar('Région non valide. Veuillez choisir parmi la liste des régions tunisiennes.');
      return;
    }

    this.checkAndAddRegion(region);
  }

  private isValidRegion(region: string): boolean {
    return this.validRegions.includes(region);
  }

  private checkAndAddRegion(region: string): void {
    this.StructRegionaleService.getAllStructRegionale().subscribe({
      next: (StructRegionales) => {
        const regionExists = StructRegionales.some(sr => sr.region === region);
        
        if (regionExists) {
          this.showErrorSnackbar('Cette région existe déjà dans la base de données.');
        } else {
          this.addNewRegion(region);
        }
      },
      error: (err) => {
        this.showErrorSnackbar('Erreur lors de la vérification des régions existantes');
        console.error(err);
      }
    });
  }

  private addNewRegion(region: string): void {
    const newStructRegionale: StructRegionale = { region };
    
    this.StructRegionaleService.addStructRegionale(newStructRegionale).subscribe({
      next: (res) => {
        this.showSuccessSnackbar('Région ajoutée avec succès!');
        this.dialogRef.close(true);
      },
      error: (err) => {
        this.showErrorSnackbar('Erreur lors de l\'ajout de la région');
        console.error(err);
      }
    });
  }

  private showSuccessSnackbar(message: string): void {
    this.snackBar.open(message, 'Fermer', {
      duration: 3000,
      panelClass: ['success-snackbar']
    });
  }

  private showErrorSnackbar(message: string): void {
    this.snackBar.open(message, 'Fermer', {
      duration: 5000,
      panelClass: ['error-snackbar']
    });
  }

  closeDialog(): void {
    this.dialogRef.close();
  }
}