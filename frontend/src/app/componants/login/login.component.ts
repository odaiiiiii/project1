import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule,NgForm } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
constructor(private router:Router){}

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

    if (this.user.email === 'user@example.com' && this.user.password === '123456') {
      this.router.navigate(['/upload']);
    } else {
      alert('Invalid email or password!');
    }
  }


  goToRegister() {
    this.router.navigate(['/register']);
  }
}

