import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { DashboardService } from '../../services/dashboard.service';
import { ReactiveFormsModule } from '@angular/forms';
import { ChartConfiguration, ChartType } from 'chart.js';

import { NgChartsModule } from 'ng2-charts';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    ReactiveFormsModule,
    NgChartsModule,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  totalEmployes: number = 0;
  totalConges: number = 0;
  enAttente: number = 0;
  validees: number = 0;
  rejetees: number = 0;

  constructor(private dashboardService: DashboardService) {}
  public pieChartLabels: string[] = ['Validées', 'Rejetées', 'En attente'];

  public pieChartData: ChartConfiguration<'pie'>['data'] = {
    labels: this.pieChartLabels,
    datasets: [
      {
        data: [0, 0, 0],
        backgroundColor: ['#4CAF50', '#F44336', '#FFC107'],
      },
    ],
  };

  public pieChartOptions: ChartConfiguration<'pie'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
  };

  public pieChartType: 'pie' = 'pie';

  ngOnInit(): void {
    this.dashboardService.getStats().subscribe((data) => {
      this.totalEmployes = data.totalEmployes || 0;
      this.totalConges = data.totalConges || 0;
      this.enAttente = data.enAttente || 0;
      this.validees = data.validees || 0;
      this.rejetees = data.rejetees || 0;
      this.pieChartData.datasets[0].data = [
        this.validees,
        this.rejetees,
        this.enAttente,
      ];
    });
  }
}
