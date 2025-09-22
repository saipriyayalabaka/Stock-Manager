import { Routes } from '@angular/router';

import { MaterialDashboardComponent } from './components/material-dashboard/material-dashboard.component';

import { ProfileComponent } from './profile/profile.component';
import { AuthGuard } from './guards/auth.guard';
import { MaterialEntryComponent } from './MaterialEntry/material-entry/material-entry.component';
import { EmployeeDetailsComponent } from './EmployeeDetails/employee-details/employee-details.component';
import { LogoutComponent } from './Logout/logout/logout.component';
import { LoginComponent } from './Login/login/login.component';
import { RegisterComponent } from './Register/register/register.component';
import { MaterialRecordComponent } from './MaterialRecords/material-records/material-records.component';

export const routes: Routes = [
  { path: 'material-dashboard', component: MaterialDashboardComponent, canActivate: [AuthGuard] },
  { path: 'material-entry', component: MaterialEntryComponent, canActivate: [AuthGuard] },
  { path: 'material-records', component: MaterialRecordComponent, canActivate: [AuthGuard] },
  { path: 'employee-details', component: EmployeeDetailsComponent, canActivate: [AuthGuard] },
  { path: 'profile', component: ProfileComponent, canActivate: [AuthGuard] },
  { path: 'logout', component: LogoutComponent, canActivate: [AuthGuard] },

  // Public
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // Default
  { path: '**', redirectTo: 'login' }
];
