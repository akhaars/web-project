import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule, MatToolbarModule, MatButtonModule],
  templateUrl: './app.component.html',
})
export class AppComponent {
  logout() {
    localStorage.clear();
    window.location.reload();
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('access');
  }
}
