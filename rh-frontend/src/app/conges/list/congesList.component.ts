import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CongesService } from '../../services/conges.service';
import { Router, RouterModule } from '@angular/router';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-conges-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    RouterModule,
  ],
  templateUrl: './congeslist.component.html',
})
export class CongesListComponent implements OnInit {
  displayedColumns: string[] = [];
  dataSource = new MatTableDataSource<any>();
  error = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private congesService: CongesService, public router: Router) {}

  ngOnInit(): void {
    if (this.router.url.includes('mes-demandes')) {
      this.displayedColumns = [
        'id',
        'startDate',
        'endDate',
        'reason',
        'status',
        'createdAt',
        
      ];
      this.loadMyConges();
    } else {
      this.displayedColumns = [
        'id',
        'startDate',
        'endDate',
        'reason',
        'status',
        'createdAt',
        'user',
        'actions',
      ];
      this.loadAllConges(); // managers/admins only
    }
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value
      .trim()
      .toLowerCase();
    this.dataSource.filter = filterValue;
  }

  validerConge(id: number) {
    this.congesService.validerConge(id).subscribe(() => this.ngOnInit());
  }

  rejeterConge(id: number) {
    this.congesService.rejeterConge(id).subscribe(() => this.ngOnInit());
  }

  loadMyConges() {
    this.congesService.getMesConges().subscribe({
      next: (data) => {
        this.dataSource = new MatTableDataSource(data);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement de vos congés.';
        console.error(err);
      },
    });
  }

  loadAllConges() {
    this.congesService.getAllConges().subscribe({
      next: (data) => {
        this.dataSource = new MatTableDataSource(data);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des congés.';
        console.error(err);
      },
    });
  }
}
