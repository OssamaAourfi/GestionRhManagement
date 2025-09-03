import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-employes-dialog',
  standalone: true,
  imports: [MatDialogModule,CommonModule],
  templateUrl: './employes-dialog.component.html',
  styleUrl: './employes-dialog.component.css',
})
export class EmployesDialogComponent {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<EmployesDialogComponent>
  ) {}

  onClose(): void {
    this.dialogRef.close();
  }
}
