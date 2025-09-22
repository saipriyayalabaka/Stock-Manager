import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MaterialService } from '../../services/material.service';

@Component({
  selector: 'app-material-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './material-records.component.html',
  styleUrls: ['./material-records.component.css']
})
export class MaterialRecordComponent implements OnInit {
  materials: any[] = [];
  filteredMaterials: any[] = [];
  searchText: string = '';

  constructor(private materialService: MaterialService) {}

  ngOnInit() {
    this.loadMaterials();
  }

  loadMaterials() {
    this.materialService.getMaterials().subscribe(data => {
      this.materials = data;
      this.filteredMaterials = [...this.materials]; // ✅ table shows initially
    });
  }

  filterMaterials() {
    const term = this.searchText.toLowerCase();
    this.filteredMaterials = this.materials.filter(m =>
      m.name.toLowerCase().includes(term) ||
      m.type.toLowerCase().includes(term) ||
      m.vendorName.toLowerCase().includes(term)
    );
  }

  isExpired(date: string): boolean {
    return new Date(date) < new Date();
  }

  isNearExpiry(date: string): boolean {
    const expiry = new Date(date);
    const today = new Date();
    const diff = (expiry.getTime() - today.getTime()) / (1000 * 3600 * 24);
    return diff > 0 && diff <= 30;
  }

  incrementQuantity(material: any) {
    this.materialService.updateQuantity(material.id, material.quantity + 1).subscribe(() => {
      material.quantity += 1;
    });
  }

  decrementQuantity(material: any) {
    if (material.quantity > 0) {
      this.materialService.updateQuantity(material.id, material.quantity - 1).subscribe(() => {
        material.quantity -= 1;
      });
    }
  }
}
