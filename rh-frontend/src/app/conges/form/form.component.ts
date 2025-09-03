import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CongesService } from '../../services/conges.service';

@Component({
  selector: 'app-conges-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form.component.html',
})
export class CongesFormComponent {
  startDate = '';
  endDate = '';
  reason = '';
  error = '';

  constructor(private congeService: CongesService, private router: Router) {}

  onSubmit() {
    const data = {
      startDate: this.startDate,
      endDate: this.endDate,
      reason: this.reason,
    };

    this.congeService.demanderConge(data).subscribe({
      next: () => this.router.navigate(['/conges/mes-demandes']),
      error: (err) => (this.error = err.error?.message || 'Erreur inconnue'),
    });
  }
}
