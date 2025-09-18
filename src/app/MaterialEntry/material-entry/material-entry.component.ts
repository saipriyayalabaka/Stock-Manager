import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MaterialService } from '../../services/material.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-material-entry',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './material-entry.component.html',
  styleUrls: ['./material-entry.component.css']
})
export class MaterialEntryComponent {
  newMaterial: any = {
    name: '',
    type: '',
    quantity: 0,
    entryDate: new Date().toISOString().split('T')[0],
    expiryDate: '',
    vendorName: '',
    vendorContact: ''
  };
  notification: string | null = null; // 👈 for toast-like message

  constructor(private materialService: MaterialService) {}

  addMaterial() {
    if (
      this.newMaterial.name &&
      this.newMaterial.type &&
      this.newMaterial.quantity &&
      this.newMaterial.expiryDate &&
      this.newMaterial.vendorName &&
      this.newMaterial.vendorContact
    ) {
      this.materialService.addMaterial({ ...this.newMaterial });

      // Reset form
      this.newMaterial = {
        name: '',
        type: '',
        quantity: 0,
        entryDate: new Date().toISOString().split('T')[0],
        expiryDate: '',
        vendorName: '',
        vendorContact: ''
      };
      this.showNotification('✅ Material added successfully!');

    }
  }
  private showNotification(message: string) {
    this.notification = message;
    setTimeout(() => (this.notification = null), 3000); // auto-hide after 3s
  }
}
