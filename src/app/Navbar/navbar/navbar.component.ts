import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
})
export class NavbarComponent implements OnInit {
  user: any = null;
  loginTime: string | null = null;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    const loggedInUserId = localStorage.getItem('loggedInUser');
    this.loginTime = localStorage.getItem('loginTime');

    if (loggedInUserId) {
      this.user = this.authService.getUserDetails(loggedInUserId);
    }
  }

  isLoggedIn(): boolean {
    return this.authService.isAuthenticated();
  }

  onLogout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
