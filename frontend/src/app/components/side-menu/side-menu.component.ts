
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-side-menu',
  templateUrl: './side-menu.component.html',
  styleUrls: ['./side-menu.component.css']
})

export class SideMenuComponent {
  opened = true;

  user = {
    name: 'John Doe',
    avatar: '' // Provide a default or empty string for avatar
  };

  constructor(private router: Router) {}

  toggleMenu() {
    this.opened = !this.opened;
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
