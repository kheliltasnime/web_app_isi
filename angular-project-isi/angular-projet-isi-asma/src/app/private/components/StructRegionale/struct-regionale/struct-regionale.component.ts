import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { StructRegionale } from 'src/app/private/model/StructRegionale';
import { StructRegionaleService } from 'src/app/private/services/StructRegionale.service';
import { AddStructRegionaleComponent } from '../add-struct-regionale/add-struct-regionale.component';

@Component({
  selector: 'app-struct-regionale',
  templateUrl: './struct-regionale.component.html',
  styleUrls: ['./struct-regionale.component.css']
})
export class StructRegionaleComponent {
  structRegionaleList: StructRegionale[] = [];
  filteredStructRegionaleList: StructRegionale[] = [];
  searchText: string = '';
  selectedStructRegionale!: StructRegionale;
  sortField: string = 'region';
  sortDirection: 'asc' | 'desc' = 'asc';

  constructor(
    private StructRegionaleService: StructRegionaleService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.displayStructRegionale();
  }

  displayStructRegionale(): void {
    this.StructRegionaleService.getAllStructRegionale().subscribe((res) => {
      this.structRegionaleList = res;
      this.filteredStructRegionaleList = [...res];
      this.sortData();
    });
  }

  selectStructRegionale(StructRegionale: StructRegionale): void {
    this.selectedStructRegionale = StructRegionale;
  }

  deleteStructRegionale(): void {
    if (this.selectedStructRegionale?.id) {
      this.StructRegionaleService
        .deleteStructRegionale(this.selectedStructRegionale.id)
        .subscribe(() => {
          this.displayStructRegionale();
        });
    }
  }

  search(): void {
    if (this.searchText.trim() === '') {
      this.filteredStructRegionaleList = [...this.structRegionaleList];
    } else {
      const searchTerm = this.searchText.toLowerCase();
      this.filteredStructRegionaleList = this.structRegionaleList.filter(StructRegionale => {
        return StructRegionale.region?.toLowerCase().includes(searchTerm) ?? false;
      });
    }
    this.sortData();
  }

  toggleSort(field: string): void {
    if (this.sortField === field) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortDirection = 'asc';
    }
    this.sortData();
  }

  private sortData(): void {
    this.filteredStructRegionaleList.sort((a, b) => {
      const fieldA = a[this.sortField as keyof StructRegionale]?.toString().toLowerCase() || '';
      const fieldB = b[this.sortField as keyof StructRegionale]?.toString().toLowerCase() || '';

      if (this.sortDirection === 'asc') {
        return fieldA.localeCompare(fieldB);
      } else {
        return fieldB.localeCompare(fieldA);
      }
    });
  }

  openAddStructRegionaleModal(): void {
    const dialogRef = this.dialog.open(AddStructRegionaleComponent, {
      width: '500px',
      data: { structRegionale: this.selectedStructRegionale }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.displayStructRegionale();
      }
    });
  }

  exportToCSV(): void {
    const headers = ['ID', 'Région'];
    const data = this.filteredStructRegionaleList.map(item => [
      item.id?.toString() ?? '',
      item.region ?? ''
    ]);

    let csvContent = headers.join(';') + '\n';
    data.forEach(row => {
      csvContent += row.join(';') + '\n';
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'structures_regionales_export.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}