import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';   // Se for usar ícones
import { MatInputModule } from '@angular/material/input';


@Component({
  selector: 'app-producer',
  standalone: true,
   imports: [
     CommonModule,
     FormsModule,
     MatButtonModule,
     MatCardModule,
     MatFormFieldModule,
     MatIconModule,        // Import para <mat-icon>
     MatInputModule
   ],
  templateUrl: './producer.component.html',
  styleUrl: './producer.component.css'
})
export class ProducerComponent {

}
