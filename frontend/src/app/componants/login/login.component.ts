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
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  user = {
    email: '',
    password: ''
  };

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(form: NgForm) {
    if (!form.valid) {
      console.log('Form is invalid');
      return;
    }

    this.authService.login(this.user.email, this.user.password).subscribe({
      next: (res) => {
        console.log('✅ Login success:', res);

        localStorage.setItem('token', res.token);

        this.router.navigate(['/upload']);
      },
      error: (err) => {
        console.error('❌ Login error:', err);
        alert('Invalid email or password!');
      }
    });
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}
