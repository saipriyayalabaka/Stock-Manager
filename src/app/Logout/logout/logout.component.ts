import { Component, Inject } from '@angular/core';
import { Router } from '@angular/router';
// Update the path below if your AuthService is located elsewhere, for example:
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-logout',
  templateUrl: './logout.component.html',
  styleUrls: ['./logout.component.css']
})
export class LogoutComponent {
  constructor(
    @Inject(AuthService) private authService: AuthService,
    private router: Router
  ) {}

  onLogout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}

// export class LogoutComponent { 
//   // component logic here
// }