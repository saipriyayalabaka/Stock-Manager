import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MaterialService {
  private materials: any[] = [];

  getMaterials() {
    return this.materials;
  }

  addMaterial(material: any) {
    // Auto-generate ID
    material.id = this.materials.length > 0 
      ? this.materials[this.materials.length - 1].id + 1 
      : 1;

    this.materials.push(material);

    // Optional: Save in localStorage
    localStorage.setItem('materials', JSON.stringify(this.materials));
  }

  loadFromStorage() {
    const data = localStorage.getItem('materials');
    if (data) {
      this.materials = JSON.parse(data);
    }
  }
  updateMaterialQuantity(id: string, newQuantity: number) {
  const materialsJson = localStorage.getItem('materials');
  let materials = materialsJson ? JSON.parse(materialsJson) : [];

  materials = materials.map((m: any) => {
    if (m.id === id) {
      return { ...m, quantity: newQuantity };
    }
    return m;
  });

  localStorage.setItem('materials', JSON.stringify(materials));
}


}
