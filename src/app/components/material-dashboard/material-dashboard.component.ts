import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialService } from '../../services/material.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-material-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './material-dashboard.component.html',
  styleUrls: ['./material-dashboard.component.css']
})
export class MaterialDashboardComponent implements OnInit {
  totalCount = 0;
  expiredCount = 0;
  expiringSoonCount = 0;
  expiredMaterials: any[] = [];
  expiringSoonMaterials: any[] = [];
  loggedInUser: string | null = null;  
  materials: any[] = [];   // ✅ strongly typed array

  constructor(
    private materialService: MaterialService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.loggedInUser = localStorage.getItem('loggedInUser'); // ✅ get logged in user

    // ✅ Subscribe to materials
    this.materialService.getMaterials().subscribe((materials: any[]) => {
      this.materials = materials;
      this.totalCount = materials.length;

      const today = new Date();

      this.expiredMaterials = materials.filter((m: any) => new Date(m.expiryDate) < today);

      this.expiringSoonMaterials = materials.filter((m: any) => {
        const expDate = new Date(m.expiryDate);
        const diffDays = (expDate.getTime() - today.getTime()) / (1000 * 3600 * 24);
        return diffDays > 0 && diffDays <= 7; // next 7 days
      });

      this.expiredCount = this.expiredMaterials.length;
      this.expiringSoonCount = this.expiringSoonMaterials.length;
    });
  }
}
