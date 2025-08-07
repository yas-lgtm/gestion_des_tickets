
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-side-menu',
  templateUrl: './side-menu.component.html',
  styleUrls: ['./side-menu.component.css']
})
export class SideMenuComponent implements OnInit {
  menuOpen = true;
  isTicketPanelExpanded = false;
  
  user = {
    name: 'John Doe',
    avatar: '' // You can set a default avatar URL here
  };

  constructor(private router: Router) {}

  ngOnInit() {
    // Load user data from localStorage or service
    this.loadUserData();
    
    // Auto-expand ticket panel if user is on a ticket management page
    this.checkTicketPanelState();
  }

  loadUserData() {
    // You can load user data from localStorage or a service
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        this.user = JSON.parse(storedUser);
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
    
    // Auto-expand ticket panel when menu opens if on ticket management page
    if (this.menuOpen) {
      this.checkTicketPanelState();
    }
  }

  isActive(route: string): boolean {
    return this.router.url === route || this.router.url.startsWith(route + '/');
  }

  checkTicketPanelState() {
    // Auto-expand ticket panel if user is on any ticket management page
    const ticketRoutes = ['/tickets', '/ticket_type', '/ticket_priority', '/ticket_state', '/ticket_history'];
    this.isTicketPanelExpanded = ticketRoutes.some(route => this.isActive(route));
  }

  logout() {
    // Clear user data and tokens
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Navigate to login page
    this.router.navigate(['/login']);
  }
}
