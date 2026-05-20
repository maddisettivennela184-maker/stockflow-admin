import {
  Component
} from '@angular/core';
import {
  Router
} from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  user: any;

  constructor(
    private router: Router
  ) {

    const userData =
      localStorage.getItem('user');

    if (userData) {

      this.user =
        JSON.parse(userData);

    }

  }
  logout() {

    const confirmLogout =
      confirm(
        'Are you sure you want to logout?'
      );

    if (!confirmLogout) {
      return;
    }

    // CLEAR STORAGE
    localStorage.removeItem('token');

    localStorage.removeItem('user');

    // REDIRECT
    this.router.navigate(['/login']);

  }

}