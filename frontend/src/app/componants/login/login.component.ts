import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  user = {
    email: '',
    password: '',
  };
  loginError = false;

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(form: NgForm) {
    if (!form.valid) {
      return;
    }

    this.authService.login(this.user.email, this.user.password).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token);

        this.router.navigate(['/upload']);
      },
      error: (err) => {
        this.loginError = true;
      },
    });
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}

