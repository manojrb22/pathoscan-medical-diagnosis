import { Component, OnInit } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ThemeService } from './theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'pathoscan-app';
  constructor(public theme: ThemeService, private router: Router) {}

  ngOnInit(): void {
    // Only apply theme logic if not on the about page
    if (!this.router.url.includes('/about')) {
      this.theme.applyDarkMode();
    }
  }
} 