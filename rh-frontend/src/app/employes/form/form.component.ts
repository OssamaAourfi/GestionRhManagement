import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-employe-form',
  templateUrl: './form.component.html',
  standalone: true,
  imports: [
    FormsModule,
    MatFormFieldModule,
    CommonModule,
    MatLabel,
    MatButtonModule,
    MatInputModule,
  ],
})
export class EmployesFormComponent implements OnInit {
  prenom = '';
  nom = '';
  poste = '';
  email = '';
  salaire = 0;
  dateEmbauche = '';
  cvFile?: File;
  photoFile?: File;
  id: number | null = null;
  error = '';
  isLoading = false;

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = +idParam;
      this.loadEmploye(this.id);
    }
  }

  loadEmploye(id: number) {
    this.isLoading = true;
    this.http.get<any>(`http://localhost:8000/api/employes/${id}`).subscribe({
      next: (emp) => {
        this.nom = emp.nom || '';
        this.prenom = emp.prenom || '';
        this.poste = emp.poste || '';
        this.email = emp.email || '';
        this.salaire = emp.salaire || 0;
        this.dateEmbauche = emp.dateEmbauche?.split('T')[0] || '';
        this.isLoading = false;
        console.log('Employee loaded:', emp);
      },
      error: (err: HttpErrorResponse) => {
        this.error = "Erreur lors du chargement de l'employé";
        this.isLoading = false;
        console.error('Load error:', err);
      },
    });
  }

  onFileSelected(event: any, type: 'cv' | 'photo') {
    const file = event.target.files[0];

    if (!file) return;

    if (this.photoFile = file) {

      console.log('Photo file selected:', this.photoFile.name, 'Size:', this.photoFile.size);
    }

    if (  this.cvFile = file) {

      console.log('CV file selected:', this.cvFile.name, 'Size:', this.cvFile.size);
    }

    this.error = ''; // Clear any previous error
  }

  onSubmit() {
    // Basic validation
    if (!this.nom || !this.prenom || !this.email || !this.poste) {
      this.error = 'Veuillez remplir tous les champs obligatoires';
      return;
    }

    if (this.salaire <= 0) {
      this.error = 'Le salaire doit être supérieur à 0';
      return;
    }

    this.isLoading = true;
    this.error = '';

    const formData = new FormData();
    formData.append('prenom', this.prenom);
    formData.append('nom', this.nom);
    formData.append('poste', this.poste);
    formData.append('email', this.email);
    formData.append('salaire', this.salaire.toString());
    formData.append('dateEmbauche', this.dateEmbauche);
    formData.append('isActive', '1');

    if (this.cvFile) {
      formData.append('cv', this.cvFile);
      console.log('CV file attached:', this.cvFile.name);
    }

    if (this.photoFile) {
      formData.append('photo', this.photoFile);
      console.log('Photo file attached:', this.photoFile.name);
    }

    // Debug: Log all FormData entries
    console.log('=== FormData being sent ===');
    formData.forEach((value, key) => {
      if (value instanceof File) {
        console.log(`${key}:`, `File(${value.name}, ${value.size} bytes, ${value.type})`);
      } else {
        console.log(`${key}:`, value);
      }
    });

    // CRITICAL: Always use POST for file uploads (even for updates)
    const url = this.id
      ? `http://localhost:8000/api/employes/${this.id}`
      : `http://localhost:8000/api/employes`;

    console.log('Sending request to:', url);
    console.log('Method: POST (for both create and update)');

    this.http.post(url, formData).subscribe({
      next: (response: any) => {
        console.log('✅ Success response:', response);
        this.isLoading = false;
        alert(this.id ? 'Employé modifié avec succès!' : 'Employé ajouté avec succès!');
        this.router.navigate(['/employes']);
      },
      error: (err: HttpErrorResponse) => {
        this.isLoading = false;
        console.error('❌ Error details:', {
          status: err.status,
          statusText: err.statusText,
          url: err.url,
          error: err.error,
          message: err.message
        });

        // Better error handling
        if (err.status === 400) {
          this.error = err.error?.message || 'Données invalides';
        } else if (err.status === 403) {
          this.error = 'Accès refusé - permissions insuffisantes';
        } else if (err.status === 404) {
          this.error = 'Employé non trouvé';
        } else if (err.status === 413) {
          this.error = 'Fichier trop volumineux';
        } else if (err.status === 500) {
          this.error = 'Erreur serveur: ' + (err.error?.message || 'Erreur interne');
        } else if (err.status === 0) {
          this.error = 'Impossible de joindre le serveur. Vérifiez votre connexion.';
        } else {
          this.error = err.error?.message || `Erreur ${err.status}: ${err.statusText}`;
        }
      },
    });
  }
}
