import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-create-event',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './create-event.component.html'
})
export class CreateEventComponent implements OnInit {
  title = '';
  description = '';
  date: any = '';
  location = '';
  category = 1;
  categories: any[] = [];
  error = '';

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.api.getCategories().subscribe({
      next: (res) => this.categories = res,
      error: () => this.categories = []
    });
  }

  createEvent(): void {
  if (!this.date) {
    this.error = 'Please select a valid date.';
    return;
  }
    const event = {
      title: this.title,
      description: this.description,
      date: new Date(this.date).toISOString(),
      location: this.location,
      category: this.category
    };

    this.api.createEvent(event).subscribe({
      next: () => this.router.navigate(['/events']),
      error: () => this.error = 'Failed to create event'
    });
  }
}
