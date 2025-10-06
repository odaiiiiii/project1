import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common'; // ✅ استيراد CommonModule
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterModule, CommonModule], // ✅ أضف CommonModule
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent {
  user = { name: '', email: '', password: '' };

  constructor(private userService: UserService, private router: Router) {}

  onSubmit(form: any) {
    if (form.valid) {
      this.userService.register(this.user).subscribe({
        next: (res) => {
          console.log('✅ API Response:', res);
          alert('Account created successfully!');
          form.reset();
          this.router.navigate(['/login']);
        },
        error: (err) => {
          console.error('❌ API Error:', err);
          alert('Failed to register. Please try again.');
        },
      });
    } else {
      console.log('❌ Form invalid');
    }
  }
}
