import { Component, ViewChild } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { RegisterService } from '../../services/register.service';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';   // Se for usar ícones
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-register',
  standalone: true,
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,        // Import para <mat-icon>
    MatInputModule,
  ],

})
export class RegisterComponent {
  @ViewChild('email') emailField!: NgModel;
  successMessage: string = '';

  constructor(private registerService: RegisterService) {}

  onSubmit(form: NgForm) {
    if (form.valid) {
      const formData = form.value;
      const payload = {
        fullName: formData.fullname,
        email: formData.email,
        password: formData.password,
        role: 'USER', // ou outra role
        active: true,
        notLocked: true,
        changePassword: true
      };

      this.registerService.registerUser(payload).subscribe({
        next: (response) => {
          localStorage.setItem('user', JSON.stringify(response));
          this.successMessage = 'Successful';
          console.log('Registro realizado com sucesso:', response);
        },
        error: (err) => {
          console.error('Erro ao registrar usuário:', err);
        }
      });
    } else {
      console.log('Formulário inválido');
    }
  }
}
