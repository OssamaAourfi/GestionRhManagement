import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CongesService } from '../../services/conges.service';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-mes-demandes',
  standalone: true,
  templateUrl: './mes-demandes.component.html',
  styleUrl: './mes-demandes.component.css',
  imports: [CommonModule, MatTableModule, MatCardModule, MatChipsModule],
})
export class MesDemandesComponent implements OnInit {
  conges: any[] = [];
  displayedColumns: string[] = ['startDate', 'endDate', 'reason', 'status'];

  constructor(private congesService: CongesService) {}

  ngOnInit(): void {
    this.congesService.getMesConges().subscribe((data) => {
      this.conges = data;

      this.conges.sort(
        (a, b) =>
          new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
      );
    });
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'VALIDEE':
        return '#4CAF50';
      case 'REJETEE':
        return '#F44336';
      case 'EN_ATTENTE':
        return '#FFC107';
      default:
        return '#9E9E9E'; 
    }
  }
}
