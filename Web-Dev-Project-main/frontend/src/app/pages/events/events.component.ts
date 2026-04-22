import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatListModule } from '@angular/material/list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    MatToolbarModule,
    MatButtonModule,
    MatCardModule,
    MatCheckboxModule,
    MatExpansionModule,
    MatListModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './events.component.html',
})
export class EventsComponent implements OnInit {
  events: any[] = [];
  attendeesMap: { [key: number]: string[] } = {};
  message = '';
  error = '';
  showUpcomingOnly = false;
  currentUser = localStorage.getItem('username') || '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents(): void {
    const upcoming = this.showUpcomingOnly ? 'true' : 'false';
    this.api.getEvents(upcoming).subscribe({
      next: (res) => {
        this.events = res;
        this.events.forEach((event) => this.loadAttendees(event.id));
      },
      error: () => {
        this.error = 'Failed to load events';
      },
    });
  }

  loadAttendees(eventId: number): void {
    this.api.getAttendees(eventId).subscribe({
      next: (res) => {
        this.attendeesMap[eventId] = res.attendees;
      },
      error: () => {
        this.attendeesMap[eventId] = ['Error loading attendees'];
      },
    });
  }

  attend(eventId: number): void {
    this.api.attendEvent(eventId).subscribe({
      next: () => {
        this.message = 'Registered successfully!';
        this.loadAttendees(eventId);
      },
      error: () => {
        this.error = 'Already registered or error occurred';
      },
    });
  }

  deleteEvent(id: number): void {
    if (confirm('Are you sure you want to delete this event?')) {
      this.api.deleteEvent(id).subscribe({
        next: () => this.loadEvents(),
        error: () => (this.error = 'Failed to delete event'),
      });
    }
  }

  toggleUpcoming(): void {
    this.showUpcomingOnly = !this.showUpcomingOnly;
    this.loadEvents();
  }

  like(eventId: number): void {
    this.api.toggleLike(eventId).subscribe({
      next: () => this.loadEvents(),
      error: () => (this.error = 'Like failed'),
    });
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('access');
  }

  logout(): void {
    localStorage.clear();
    window.location.reload();
  }
}
