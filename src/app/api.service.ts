import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment'; 
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  // ✅ LANDING PAGE
  getProjects(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/public/projects`);
  }

  getClients(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/public/clients`);
  }

  // ✅ CONTACT FORM
  submitContact(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/public/contact`, data);
  }

  // ✅ NEWSLETTER
  subscribeNewsletter(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/newsletter/subscribe`, data);
  }

  // ✅ ADMIN GET
  getContacts(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/admin/contacts`);
  }

  getSubscribers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/admin/subscribers`);
  }

  // ✅ ADMIN POST (🔥 THESE WERE MISSING — NOW FIXED)
  addClient(formData: FormData): Observable<any> {
    return this.http.post(`${this.baseUrl}/admin/clients`, formData);
  }

  addProject(formData: FormData): Observable<any> {
    return this.http.post(`${this.baseUrl}/admin/projects`, formData);
  }
}
