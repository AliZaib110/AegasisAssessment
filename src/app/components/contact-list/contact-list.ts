import { CommonModule } from '@angular/common';
import { Component, computed, EventEmitter, inject, Input, Output, signal } from '@angular/core';
import { ContactsStore } from '../../shared/contacts.store';
import { ContactService } from '../../services/contactService';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-list.html',
  styleUrl: './contact-list.css',
})
export class ContactList {
  private service = inject(ContactService);
  private store = inject(ContactsStore);

  contacts = signal<any[]>([]);

  ngOnInit() {
    this.service.getContacts().subscribe((data) => {
      this.contacts.set(data);

      // auto select first contact
      if (data.length) this.store.setSelected(data[0]);
    });
  }

  @Input() isSidebarOpen = true;

  @Output() sidebarToggle = new EventEmitter<boolean>();

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
    this.sidebarToggle.emit(this.isSidebarOpen);
  }
  select(contact: any) {
    this.store.setSelected(contact);
  }
  selected = this.store.selectedContact;

}
