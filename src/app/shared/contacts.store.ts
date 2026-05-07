import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ContactsStore {
  selectedContact = signal<any | null>(null);

  setSelected(contact: any) {
    this.selectedContact.set(contact);
  }
}
