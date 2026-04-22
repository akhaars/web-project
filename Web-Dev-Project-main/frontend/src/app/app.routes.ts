import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { EventsComponent } from './pages/events/events.component';
import { CreateEventComponent } from './pages/create-event/create-event.component';
import { MyEventsComponent } from './pages/my-events/my-events.component';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'events', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'events', component: EventsComponent, canActivate: [authGuard] },
  { path: 'create', component: CreateEventComponent, canActivate: [authGuard] },
  { path: 'my-events', component: MyEventsComponent, canActivate: [authGuard] }
];
