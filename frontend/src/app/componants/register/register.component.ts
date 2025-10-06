import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '../../../../node_modules/@angular/router/router_module.d-Bx9ArA6K';

@Component({
  selector: 'app-register',
  imports: [FormsModule, CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  user = {
    name: '',
    email: '',
    password: '',
  };

  onSubmit(form: any) {
    if (form.valid) {
      console.log('✅ User Data:', this.user);
      alert('Account created successfully!');
      form.reset();
    } else {
      console.log('❌ Form invalid');
    }
  }
}
