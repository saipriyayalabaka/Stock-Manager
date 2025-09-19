import { Routes, RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { EmployeeDetailsComponent } from './EmployeeDetails/employee-details/employee-details.component';
import { MaterialRecordComponent } from './MaterialRecords/material-records/material-records.component';
import { MaterialEntryComponent } from './MaterialEntry/material-entry/material-entry.component';
import { MaterialDashboardComponent } from './components/material-dashboard/material-dashboard.component';
import { LoginComponent } from './Login/login/login.component';
import { RegisterComponent } from './Register/register/register.component';
import { LogoutComponent } from './Logout/logout/logout.component';
import { AuthGuard } from './guards/auth.guard';
import { ProfileComponent } from './profile/profile.component';

export const routes: Routes = [
  { path: 'material-dashboard', component: MaterialDashboardComponent, canActivate: [AuthGuard] },
  { path: 'material-entry', component: MaterialEntryComponent, canActivate: [AuthGuard] },
  { path: 'material-records', component: MaterialRecordComponent, canActivate: [AuthGuard] },
  { path: 'employee-details', component: EmployeeDetailsComponent, canActivate: [AuthGuard] },
  { path: 'profile', component: ProfileComponent, canActivate: [AuthGuard] },  // ✅ Added
  { path: 'logout', component: LogoutComponent, canActivate: [AuthGuard] },

  // Public routes
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // Default redirect
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
