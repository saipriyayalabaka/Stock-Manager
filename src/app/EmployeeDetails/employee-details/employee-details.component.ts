import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-employee-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-details.component.html',
  styleUrls: ['./employee-details.component.css']
})
export class EmployeeDetailsComponent implements OnInit {
  employees: any[] = [];

  constructor(private authService: AuthService) {}

 ngOnInit() {
  this.authService.getAllUsers().subscribe(data => {
    console.log("API Response:", data);  // 👀 Check what comes here
    this.employees = data;
  }, error => {
    console.error("Error fetching users:", error);
  });
}


}
