import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  username = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  login() {
    if (!this.username.trim()) return;
    this.auth.login(this.username);
    this.router.navigate(['/home']);
  }
}
