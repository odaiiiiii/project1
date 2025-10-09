import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterModule, CommonModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent {
  user = { name: '', email: '', password: '' };

  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(private userService: UserService, private router: Router) {}

  onSubmit(form: any) {
    this.successMessage = null;
    this.errorMessage = null;

    if (form.valid) {
      this.userService.register(this.user).subscribe({
        next: (res) => {
          console.log('✅ API Response:', res);
          this.successMessage = 'Account created successfully!';
          form.reset();

          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 2000);
        },
        error: (err) => {
          console.error('❌ API Error:', err);
          this.errorMessage = 'Failed to register. Please try again.';
        },
      });
    } else {
      console.log('❌ Form invalid');
      this.errorMessage = 'Please fill in all required fields correctly.';
    }
  }

  closeAlert(type: 'success' | 'error') {
    if (type === 'success') this.successMessage = null;
    if (type === 'error') this.errorMessage = null;
  }
}

