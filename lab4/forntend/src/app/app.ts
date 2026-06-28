import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, Router, Event, NavigationStart, NavigationEnd, NavigationCancel, NavigationError } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  // THIS IS CRITICAL: It tells Angular this component is allowed to use Routing
  imports: [RouterOutlet, RouterLink, NgIf],
  templateUrl: './app.html'
})
export class AppComponent {
  isLoading = false;

  constructor(private router: Router) {
    // This controls the bonus loading spinner!
    this.router.events.subscribe((event: Event) => {
      if (event instanceof NavigationStart) {
        this.isLoading = true;
      }
      if (event instanceof NavigationEnd || event instanceof NavigationCancel || event instanceof NavigationError) {
        this.isLoading = false;
      }
    });
  }
}