import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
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

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
