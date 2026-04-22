import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  baseUrl = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/token/`, { username, password });
  }


  createEvent(event: any): Observable<any> {
    const token = localStorage.getItem('access');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.post(`${this.baseUrl}/events/`, event, { headers });
  }

  attendEvent(eventId: number): Observable<any> {
    const token = localStorage.getItem('access');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.post(`${this.baseUrl}/attend/`, { event_id: eventId }, { headers });
  }
  getAttendees(eventId: number): Observable<any> {
  const token = localStorage.getItem('access');
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  return this.http.get(`${this.baseUrl}/events/${eventId}/attendees/`, { headers });
}
deleteEvent(eventId: number): Observable<any> {
  const token = localStorage.getItem('access');
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  return this.http.delete(`${this.baseUrl}/events/${eventId}/`, { headers });
}
getEvents(upcoming: string = 'false'): Observable<any> {
  const token = localStorage.getItem('access');
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  return this.http.get(`${this.baseUrl}/events/?upcoming=${upcoming}`, { headers });
}

getMyEvents(): Observable<any> {
  const token = localStorage.getItem('access');
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  return this.http.get(`${this.baseUrl}/my-events/`, { headers });
}
getCategories(): Observable<any> {
  return this.http.get(`${this.baseUrl}/categories/`);
}
toggleLike(eventId: number): Observable<any> {
  const token = localStorage.getItem('access');
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  return this.http.post(`${this.baseUrl}/like/`, { event_id: eventId }, { headers });
}

}
