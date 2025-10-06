import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true, // لأننا نستخدم standalone component
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  user = {
    email: '',
    password: ''
  };

  // onSubmit(form: any) {
  //   if (form.valid) {
  //     console.log('Form Submitted!', this.user);
  //   } else {
  //     console.log('Form is invalid');
  //   }
  // }

  onSubmit(form: NgForm) {
    if (!form.valid) {
      console.log('Form is invalid');
      return;
    }

    // ✅ استدعاء API backend
    this.authService.login(this.user.email, this.user.password).subscribe({
      next: (res) => {
        console.log('✅ Login success:', res);

        // 🟡 مثلاً: خزن التوكن في LocalStorage
        localStorage.setItem('token', res.token);

        // 🟢 بعد تسجيل الدخول بنجاح، وجّهه إلى صفحة أخرى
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
