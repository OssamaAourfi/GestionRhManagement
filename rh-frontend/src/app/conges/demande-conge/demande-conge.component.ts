import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CongesService } from '../../services/conges.service';

// Angular Material
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
@Component({
  selector: 'app-demande-conge',
  standalone: true,
  templateUrl: './demande-conge.component.html',
  styleUrl: './demande-conge.component.css',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
  ],
})
export class DemandeCongeComponent implements OnInit {
  congeForm!: FormGroup;
  message: string = '';


  constructor(private fb: FormBuilder, private congesService: CongesService, private router: Router) {}

  ngOnInit(): void {
    this.congeForm = this.fb.group({
      dateDebut: ['', Validators.required],
      dateFin: ['', Validators.required],
      motif: [''],
    });
  }

  onSubmit(): void {
    if (this.congeForm.valid) {
      const form = this.congeForm.value;

      const payload = {
        startDate: this.formatDate(form.dateDebut),
        endDate: this.formatDate(form.dateFin),
        reason: form.motif,
      };

      console.log('Payload envoyé:', payload);

      this.congesService.demanderConge(payload).subscribe({
        next: () => {
          this.message = 'Demande envoyée avec succès !';
          this.congeForm.reset();
          this.router.navigate(['/conges/mes-demandes']);
        },
        error: (error) => {
          console.error('Erreur API:', error);
          this.message = "Erreur lors de l'envoi de la demande.";
        },
      });
    }
  }

  formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }
}
