import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { MatFormField, MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatCard, MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule,MatFormField,MatLabel,MatCard,MatFormFieldModule,
      MatInputModule,
      MatCardModule,
      MatButtonModule,],
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  email = '';
  password = '';
  prenom = '';
  nom = '';
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    const data = {
      email: this.email,
      password: this.password,
      prenom: this.prenom,
      nom: this.nom,
      roles: ['ROLE_USER'],
    };

    this.authService.register(data).subscribe({
      next: () => this.router.navigate(['/login']),
      error: (err) => {
        this.error = err.error?.message || 'Erreur inconnue';
      },
    });
  }
}
