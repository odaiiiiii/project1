import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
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

  onSubmit(form: NgForm) {
    this.successMessage = null;
    this.errorMessage = null;

    if (form.valid) {
      this.userService.register(this.user).subscribe({
        next: (res) => {
          this.successMessage = 'Account created successfully!';

          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 2000);
        },
        error: (err) => {
          this.errorMessage = 'Failed to register. Please try again.';
        },
      });
    } else {
      this.errorMessage = 'Please fill in all required fields correctly.';
    }
  }

  closeAlert(type: 'success' | 'error') {
    if (type === 'success') this.successMessage = null;
    if (type === 'error') this.errorMessage = null;
  }
}
