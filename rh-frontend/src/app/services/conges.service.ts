import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CongesService {
  private apiUrl = 'http://localhost:8000/api/conges';

  constructor(private http: HttpClient) {}

  // ➕ Demande de congé (USER)
  demanderConge(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  // 📋 Mes demandes (USER)
  getMesConges(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // ✅ Valider (MANAGER)
  validerConge(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/valider`, {});
  }

  // ❌ Rejeter (MANAGER)
  rejeterConge(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/rejeter`, {});
  }

  // 📄 Liste complète (MANAGER)
  getAllConges(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/admin/conges`);
  }

  // 📥 Exporter PDF par ID (MANAGER)
  exporterConge(id: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/${id}/export`, {
      responseType: 'blob',
    });
  }

  // 📥 Exporter liste complète PDF (MANAGER)
  exporterListe(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/admin/conges/export`, {
      responseType: 'blob',
    });
  }
}
