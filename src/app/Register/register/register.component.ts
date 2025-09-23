import { Component, Inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true, // ✅ Mark as standalone
  imports: [CommonModule, FormsModule, RouterLink], // ✅ Add FormsModule here
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent {
  userId = '';
  password = '';
  showPassword: boolean = false;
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
    // ✅ Password strictness
    const passwordRegex =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(this.password)) {
      this.errorMessage =
        '⚠️ Password must be at least 8 chars, include uppercase, number & special character.';
      return;
    }

    // ✅ Contact strictness (must be 10 digits)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(this.contact)) {
      this.errorMessage = '⚠️ Contact number must be exactly 10 digits.';
      return;
    }

    // ✅ If validation passes, proceed
    this.authService
      .register({
        userId: this.userId,
        password: this.password,
        fullName: this.fullName,
        email: this.email,
        contact: this.contact,
        department: this.department,
        role: this.role,
      })
      .subscribe({
        next: (success) => {
          if (success) {
            this.successMessage = '✅ Registration successful! Redirecting...';
            setTimeout(() => {
              this.router.navigate(['/login']);
            }, 1500);
          } else {
            this.errorMessage =
              '⚠️ User ID already exists. Please try another.';
          }
        },
      });
  }
}
