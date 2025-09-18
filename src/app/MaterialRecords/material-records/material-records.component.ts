import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialService } from '../../services/material.service';

@Component({
  selector: 'app-material-record',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './material-records.component.html',
  styleUrls: ['./material-records.component.css'],
})
export class MaterialRecordComponent  {
  materials: any[] = [];

  constructor(private materialService: MaterialService) {}

  ngOnInit() {
    this.materialService.loadFromStorage(); // ensures persistence
    this.materials = this.materialService.getMaterials();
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
    return diffDays >= 0 && diffDays <= 7; // 7 days
  }
}
