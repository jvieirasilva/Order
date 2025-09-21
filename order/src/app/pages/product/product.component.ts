import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { ProductService } from '../../services/product.service.ts.service'; // adjust path if needed
import { debug } from 'console';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule
  ],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent {
  message: string = '';
  success: boolean = false;

  constructor(private productService: ProductService) {}

  onSubmit(form: NgForm) {
    debugger;
    if (form.valid) {
      const { description, unityValue } = form.value;
      const payload = {
        id: 0,
        description,
        unityValue: parseFloat(unityValue)
      };

      this.productService.createProduct(payload).subscribe({
        next: () => {
          this.message = 'Product created successfully';
          this.success = true;
          form.resetForm();
        },
        error: () => {
          this.message = 'Error creating product';
          this.success = false;
        }
      });
    } else {
      this.message = 'Please fill in all required fields.';
      this.success = false;
    }
  }
}
