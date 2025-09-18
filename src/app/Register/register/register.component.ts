import { Component, Inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,     // ✅ Mark as standalone
  imports: [CommonModule, FormsModule, RouterLink],  // ✅ Add FormsModule here
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  userId = '';
  password = '';
  showPassword:boolean = false;
  errorMessage = '';
  successMessage = '';
  fullName: string = '';
  email: string = '';
  contact: string = '';
  department: string = '';
  role: string = '';

  constructor(
    @Inject(AuthService) private authService: AuthService,
    private router: Router
  ) {}
togglePassword() {
    this.showPassword = !this.showPassword;
  }
onRegister() {
  const success = this.authService.register(this.userId, this.password, {
    fullName: this.fullName,
    email: this.email,
    contact: this.contact,
    department: this.department,
    role: this.role
  });

  if (success) {
    this.successMessage = '✅ Registration successful! Redirecting...';
    this.authService.login(this.userId, this.password);

    setTimeout(() => {
      this.router.navigate(['/login']); // ✅ redirect to login
    }, 1500);
  } else {
    this.errorMessage = '⚠️ User ID already exists. Please try another.';
  }
}

}
