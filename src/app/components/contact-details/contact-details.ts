import { CommonModule } from '@angular/common';
import { Component, effect, inject, signal } from '@angular/core';
import { ContactsStore } from '../../shared/contacts.store';
import { ContactService } from '../../services/contactService';

@Component({
  selector: 'app-contact-details',
  imports: [CommonModule],
  templateUrl: './contact-details.html',
  styleUrl: './contact-details.css',
})
export class ContactDetails {
  private store = inject(ContactsStore);
  private service = inject(ContactService);

  // selected contact (shared from list)
  contact = this.store.selectedContact;

  // emails from API
  emails = signal<any[]>([]);

  // loading state (good practice)
  loading = signal(false);

  constructor() {
    // react when selected contact changes
    effect(() => {
      const selected = this.contact();

      if (!selected) return;

      this.loading.set(true);

      this.service.getEmails(selected.id).subscribe({
        next: (res) => {
          this.emails.set(res);
          this.loading.set(false);
        },
        error: () => {
          this.emails.set([]);
          this.loading.set(false);
        },
      });
    });
  }
  // helper: first email = primary
  primaryEmail(): string | null {
    return this.emails().length ? this.emails()[0].email : null;
  }
}
