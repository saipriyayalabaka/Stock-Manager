import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './Navbar/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,  // ✅ mark as standalone
  imports: [RouterOutlet, NavbarComponent], // ✅ bring in dependencies
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {}
