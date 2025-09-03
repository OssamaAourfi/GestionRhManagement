import { Component, OnInit, ViewChild } from '@angular/core';
import { EmployeService } from '../../services/employe.service';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Router, RouterModule } from '@angular/router';
import { MatFormFieldModule} from '@angular/material/form-field';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { AuthService } from '../../core/auth.service';
import { HttpClient, HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EmployesDialogComponent } from '../employes-dialog/employes-dialog.component';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-employes-list',
  templateUrl: './list.component.html',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    RouterModule,
    MatDialogModule,
  ],
})
export class EmployesListComponent implements OnInit {
  employes: any[] = [];
  displayedColumns: string[] = [
    'id',
    'nom',
    'prenom',
    'poste',
    'email',
    'actions',
    'photo',
  ];
  dataSource = new MatTableDataSource<any>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  role: any;

  constructor(
    private employeService: EmployeService,
    private router: Router,
    private auth: AuthService,
    private http: HttpClient,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.fetchEmployes();
  }

  isUser(): boolean {
    return this.auth.isUser();
  }
  fetchEmployes() {
    this.employeService.getEmployes().subscribe({
      next: (data) => {
        this.dataSource.data = data;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des employés:', err);
      },
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value
      .trim()
      .toLowerCase();
    this.dataSource.filter = filterValue;
  }

  editEmploye(id: number) {
    this.router.navigate(['/employes', id]);
  }

  deleteEmploye(id: number) {
    if (confirm('Voulez-vous vraiment supprimer cet employé ?')) {
      this.employeService.deleteEmploye(id).subscribe({
        next: () => {
          alert('Employé supprimé');
          this.fetchEmployes();
        },
        error: (err) => alert('Erreur: ' + err.message),
      });
    }
  }
  // exportToPDF(id: number) {
  //   const token = localStorage.getItem('token');

  //   this.http
  //     .get(`http://localhost:8000/api/employes/${id}/export`, {
  //       responseType: 'blob',
  //       headers: {
  //         Authorization: `Bearer ${token}`,
  //       },
  //     })
  //     .subscribe(
  //       (blob) => {
  //         const fileURL = URL.createObjectURL(blob);
  //         window.open(fileURL);
  //       },
  //       (err) => {
  //         console.error(err);
  //         alert("Erreur lors de l'export PDF");
  //       }
  //     );
  // }
  exportAllEmployes() {
    const token = localStorage.getItem('token');
    if (!token) {
      console.error('No authentication token found');
      alert('Non autorisé. Veuillez vous connecter.');
      return;
    }

    // Show loading indicator
    console.log('Starting PDF export...');

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      Accept: 'application/pdf',
    });

    this.http
      .get('http://localhost:8000/api/employes/export-all', {
        headers: headers,
        responseType: 'blob',
        observe: 'response', // Get full response to check status
      })
      .pipe(
        finalize(() => {
          // Hide loading indicator here if you have one
          console.log('PDF export request completed');
        })
      )
      .subscribe({
        next: (response: HttpResponse<Blob>) => {
          console.log('PDF export successful', response);

          // Check if response is actually a PDF
          const contentType = response.headers.get('content-type');
          if (contentType && contentType.includes('application/pdf')) {
            const blob = response.body;
            if (blob) {
              const url = window.URL.createObjectURL(blob);
              const link = document.createElement('a');
              link.href = url;
              link.download = 'liste_employes.pdf';
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
              window.URL.revokeObjectURL(url);

              console.log('PDF downloaded successfully');
            }
          } else {
            console.error('Response is not a PDF:', contentType);
            alert("Erreur: Le serveur n'a pas retourné un fichier PDF.");
          }
        },
        error: (error: HttpErrorResponse) => {
          console.error('Error during PDF export:', error);

          let errorMessage = "Erreur lors de l'exportation.";

          if (error.status === 401) {
            errorMessage = 'Non autorisé. Veuillez vous reconnecter.';
            // Redirect to login or refresh token
          } else if (error.status === 403) {
            errorMessage =
              "Accès refusé. Vous n'avez pas les permissions nécessaires.";
          } else if (error.status === 404) {
            errorMessage = 'Aucun employé trouvé.';
          } else if (error.status === 500) {
            errorMessage = 'Erreur serveur lors de la génération du PDF.';

            // Try to read error message from blob if it's JSON
            if (error.error instanceof Blob) {
              error.error.text().then((text) => {
                try {
                  const errorObj = JSON.parse(text);
                  console.error('Server error details:', errorObj);
                  if (errorObj.message) {
                    alert(`Erreur serveur: ${errorObj.message}`);
                    return;
                  }
                } catch (e) {
                  console.error('Could not parse error response:', text);
                }
              });
            }
          }

          alert(errorMessage);
        },
      });
  }

  showEmployeeInfo(employe: any): void {
    const dialogRef = this.dialog.open(EmployesDialogComponent, {
      data: employe, // تمرير البيانات إلى الـ Dialog
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log('La boîte de dialogue a été fermée');
    });
  }
}
