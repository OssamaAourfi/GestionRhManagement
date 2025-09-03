import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployesDialogComponent } from './employes-dialog.component';

describe('EmployesDialogComponent', () => {
  let component: EmployesDialogComponent;
  let fixture: ComponentFixture<EmployesDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployesDialogComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EmployesDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
