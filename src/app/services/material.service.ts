import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MaterialService {
  private apiUrl = 'http://127.0.0.1:8000/materials';  // ✅ Backend URL

  constructor(private http: HttpClient) {}

  /** ✅ Fetch all materials */
  getMaterials(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  /** ✅ Add a new material */
  addMaterial(material: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, material);
  }

  /** ✅ Update material quantity */
  updateQuantity(id: number, quantity: number): Observable<any> {
    return this.http.put<any>(
      `${this.apiUrl}/${id}/quantity`,
      {}, // request body (empty for now, since quantity is passed as query param)
      {
        params: { quantity: quantity.toString() } // ✅ properly send as query param
      }
    );
  }

  /** 🔥 (Optional) Delete material by ID */
  deleteMaterial(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
