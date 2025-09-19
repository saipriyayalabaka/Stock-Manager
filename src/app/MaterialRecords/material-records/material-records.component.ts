import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialService } from '../../services/material.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-material-record',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './material-records.component.html',
  styleUrls: ['./material-records.component.css'],
})
export class MaterialRecordComponent implements OnInit {
  materials: any[] = [];
  filteredMaterials: any[] = [];
  searchText: string = '';

  constructor(private materialService: MaterialService) {}

  ngOnInit() {
    this.materialService.loadFromStorage();
    this.materials = this.materialService.getMaterials();
    this.filteredMaterials = [...this.materials]; // ✅ load all initially
  }

  filterMaterials() {
    const term = this.searchText.trim().toLowerCase();

    if (term === '') {
      // ✅ Reset table when search box is empty
      this.filteredMaterials = [...this.materials];
    } else {
      this.filteredMaterials = this.materials.filter(
        (m) =>
          m.name.toLowerCase().includes(term) ||
          m.type.toLowerCase().includes(term) ||
          m.vendorName.toLowerCase().includes(term) ||
          m.vendorContact.toLowerCase().includes(term)
      );
    }
  }

  isExpired(expiryDate: string): boolean {
    const today = new Date();
    const expDate = new Date(expiryDate);
    return expDate < today;
  }

  isNearExpiry(expiryDate: string): boolean {
    const today = new Date();
    const expDate = new Date(expiryDate);
    const diffTime = expDate.getTime() - today.getTime();
    const diffDays = diffTime / (1000 * 3600 * 24);
    return diffDays >= 0 && diffDays <= 7;
  }
  incrementQuantity(material: any) {
  material.quantity++;
  this.materialService.updateMaterialQuantity(material.id, material.quantity);
}

decrementQuantity(material: any) {
  if (material.quantity > 0) {  // prevent negative quantities
    material.quantity--;
    this.materialService.updateMaterialQuantity(material.id, material.quantity);
  }
}


}
