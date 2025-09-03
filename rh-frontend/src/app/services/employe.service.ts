import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Employe {
  dateEmbauche: any;
  poste: any;
  id: number;
  email: string;
  nom?: string;
  prenom?: string;
  role?: string;

}

@Injectable({
  providedIn: 'root',
})
export class EmployeService {
  private apiUrl = 'http://localhost:8000/api/employes';

  constructor(private http: HttpClient) {}

  getEmployes(): Observable<Employe[]> {
    return this.http.get<Employe[]>(this.apiUrl);
  }
  ajouterEmploye(data: any) {
    return this.http.post(`${this.apiUrl}`, data);
  }
  getEmployeById(id: number) {
    return this.http.get<Employe>(`${this.apiUrl}/${id}`);
  }

  updateEmploye(id: number, data: any) {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  deleteEmploye(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
