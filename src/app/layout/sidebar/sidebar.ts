import {
  Component
} from '@angular/core';

import {
  RouterLink,
  RouterLinkActive
} from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {

  user: any;

  constructor() {

    const userData =
      localStorage.getItem('user');

    if (userData) {

      this.user =
        JSON.parse(userData);

    }

  }

}