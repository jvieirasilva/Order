import { Component, ViewChild } from '@angular/core';
import { NgForm, NgModel, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service.ts.service'; // your service path
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { AppComponent } from '../../app.component'; 



@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
  ]
})
export class LoginComponent {
  @ViewChild('email') emailField!: NgModel;
  successMessage = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router, private appComponent: AppComponent) {}


  onSubmit(form: NgForm) {
    if (form.valid) {
      const credentials = {
        email: form.value.email,
        password: form.value.password
      };

      this.authService.authenticate(credentials).subscribe({
        next: (response) => {
          const user = response.body;
          const token = response.headers.get('authorization');
          const refreshToken = response.headers.get('refresh-token');

          if (typeof window !== 'undefined') {
            localStorage.setItem('user', JSON.stringify(user));
            localStorage.setItem('token', token || '');
            localStorage.setItem('refreshToken', refreshToken || '');
          }


          this.successMessage = 'Login successful!';
          this.errorMessage = '';
       


          // 🔁 Navigate to OrderComponent or call logic after login
          this.router.navigate(['/order']); // make sure /order route is defined
        },
        error: (err) => {
          this.successMessage = '';
          this.errorMessage = 'Login failed. Please check your credentials.';
          console.error('Login error:', err);
        }
      });
    } else {
      console.log('Formulário inválido');
    }
  }
}
