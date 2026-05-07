import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ContactList } from "./components/contact-list/contact-list";
import { ContactDetails } from "./components/contact-details/contact-details";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule, ContactList, ContactDetails],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Assessment');
  isSidebarOpen = true;
}
