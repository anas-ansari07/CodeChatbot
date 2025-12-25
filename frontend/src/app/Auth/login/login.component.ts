import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterModule, FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  username : string = '';
  password : string = '';
  error : string | null = null;

  constructor(private router: Router) {}

  login() {
  //   const correctUser = "admin";
  //   const correctPass = "12345";

  //   if (this.username === correctUser && this.password === correctPass) {
  //     localStorage.setItem('loggedIn', 'true');
  //     this.router.navigate(['/app']);
  //   } else {
  //     this.error = "Invalid username or password";
  //   }
  // }

  if(!this.username || !this.password) {
    this.error = "Username and Password are required";
    return;
  }

  localStorage.setItem('loggedIn', 'true');
  localStorage.setItem('username', this.username);
  this.router.navigate(['/app']);
}
 
}
