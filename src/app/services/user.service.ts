import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MaterialService {
  private apiUrl = 'http://localhost:8000/employeeDetails'; // FastAPI backend

  constructor(private http: HttpClient) {}

  

  add(material: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/`, material);
  }

  updateQuantity(id: number, quantity: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/quantity?quantity=${quantity}`, {});
  }
}
