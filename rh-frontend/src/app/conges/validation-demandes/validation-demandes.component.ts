import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CongesService } from '../../services/conges.service';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-validation-demandes',
  standalone: true,
  templateUrl: './validation-demandes.component.html',
  styleUrl: './validation-demandes.component.css',
  imports: [CommonModule, MatTableModule, MatButtonModule, MatCardModule],
})
export class ValidationDemandesComponent implements OnInit {
  conges: any[] = [];
  displayedColumns: string[] = [
    'user',
    'startDate',
    'endDate',
    'reason',
    'status',
    'actions',
  ];

  constructor(private congesService: CongesService) {}

  ngOnInit(): void {
    this.loadConges();
  }

  loadConges(): void {
    this.congesService.getAllConges().subscribe((data) => {
      this.conges = data;
    });
  }

  valider(id: number): void {
    this.congesService.validerConge(id).subscribe(() => this.loadConges());
  }

  rejeter(id: number): void {
    this.congesService.rejeterConge(id).subscribe(() => this.loadConges());
  }
}
