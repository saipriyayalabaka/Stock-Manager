import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';  
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],  // ✅ Add FormsModule here
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  userId: string = '';
  password: string = '';
  showPassword: boolean = false;
  errorMessage: string = '';

  // Inject AuthService and Router
  constructor(private authService: AuthService, private router: Router) {}

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

 onLogin() {
  this.authService.login({ userId: this.userId, password: this.password })
    .subscribe({
      next: (response) => {
        // Save token or session if backend sends one
        localStorage.setItem('authToken', response.token || 'dummy-token');
        localStorage.setItem('loggedInUserId', this.userId);

        this.router.navigate(['/material-dashboard']);
      },
      error: () => {
        this.errorMessage = 'Invalid credentials!';
      }
    });
}

}

