import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../theme.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  isMobileMenuOpen = false;

  constructor(public theme: ThemeService, public location: Location) {}

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
  }

  toggleDarkMode(): void {
    this.theme.toggleDarkMode();
  }

  get isDarkMode(): boolean {
    return this.theme.isDarkMode;
  }

  debugTheme(): void {
    console.log('=== THEME DEBUG ===');
    console.log('Navbar isDarkMode:', this.isDarkMode);
    console.log('Theme service state:');
    this.theme.getCurrentState();
    console.log('Current URL:', this.location.path());
    console.log('Document classes:', document.documentElement.className);
    console.log('==================');
  }
} 