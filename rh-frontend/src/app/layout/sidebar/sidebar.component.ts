import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../core/auth.service';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatOption } from '@angular/material/core';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { MatSelect } from '@angular/material/select';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, MatListModule,MatOption,MatLabel,MatFormFieldModule,MatCard,MatCardHeader,MatCardTitle,MatSelect,MatCardContent],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent implements OnInit {
  role: string = '';
  constructor(public auth: AuthService) {}
  ngOnInit(): void {
    const userStr = localStorage.getItem('user');
      console.log('User from localStorage:', userStr);
   if (userStr) {
     const user = JSON.parse(userStr);
     this.role = user.roles?.[0] ?? '';
     console.log('Role:', this.role);
   }
  }
}
