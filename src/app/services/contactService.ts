import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  address: string;
}

interface EmailAddress {
  id: string;
  email: string;
}

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  private http = inject(HttpClient);

  // 🔥 Replace with your mockapi URL
  private baseUrl = 'https://69fba72988a7af0ecca96339.mockapi.io/api/v1';

  getContacts(): Observable<Contact[]> {
    return this.http.get<Contact[]>(`${this.baseUrl}/contacts`);
  }

  getEmails(contactId: string): Observable<EmailAddress[]> {
    return this.http.get<EmailAddress[]>(`${this.baseUrl}/contacts/${contactId}/email_addresses`);
  }
}
