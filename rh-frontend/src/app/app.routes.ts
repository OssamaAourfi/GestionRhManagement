import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { HomeComponent } from './dashboard/home/home.component';
import { authGuard } from './core/auth.guard';
import { EmployesListComponent } from './employes/list/list.component';
import { EmployesFormComponent } from './employes/form/form.component';
import { CongesListComponent } from './conges/list/congesList.component';
import { CongesFormComponent } from './conges/form/form.component';
import { DemandeCongeComponent } from './conges/demande-conge/demande-conge.component';
import { MesDemandesComponent } from './conges/mes-demandes/mes-demandes.component';
import { ValidationDemandesComponent } from './conges/validation-demandes/validation-demandes.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: HomeComponent },
      // ✅ Employés
      { path: 'employes', component: EmployesListComponent },
      { path: 'employes/nouveau', component: EmployesFormComponent },
      { path: 'employes/:id', component: EmployesFormComponent },
      // ✅ Congés
      { path: 'conges', component: CongesListComponent },
      { path: 'conges/nouveau', component: CongesFormComponent },
      { path: 'conges/demande', component: DemandeCongeComponent },
      { path: 'conges/mes-demandes', component: MesDemandesComponent },
      { path: 'conges/validation', component: ValidationDemandesComponent },
    ],
  },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: '**', redirectTo: '' },
];
