import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard';
import { UsersComponent } from './models/user/user';

export const routes: Routes = [
  {
    path: '',
    component: DashboardComponent
  },
  {
    path: 'users',
    component: UsersComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];
