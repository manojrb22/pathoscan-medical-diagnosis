import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  isDarkMode = false;

  constructor() {
    console.log('ThemeService constructor called');
    const saved = localStorage.getItem('theme');
    if (saved) {
      this.isDarkMode = saved === 'dark';
      console.log('Loaded saved theme:', saved, 'isDarkMode:', this.isDarkMode);
    } else {
      this.isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
      console.log('Using system preference, isDarkMode:', this.isDarkMode);
    }
    this.applyDarkMode();
  }

  toggleDarkMode() {
    console.log('toggleDarkMode called, current isDarkMode:', this.isDarkMode);
    this.isDarkMode = !this.isDarkMode;
    localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
    console.log('New isDarkMode:', this.isDarkMode);
    this.applyDarkMode();
  }

  applyDarkMode() {
    console.log('applyDarkMode called, isDarkMode:', this.isDarkMode);
    if (this.isDarkMode) {
      document.documentElement.classList.add('dark');
      console.log('Added dark class to document');
    } else {
      document.documentElement.classList.remove('dark');
      console.log('Removed dark class from document');
    }
  }

  // Debug method to check current state
  getCurrentState() {
    console.log('Current theme state:', {
      isDarkMode: this.isDarkMode,
      hasDarkClass: document.documentElement.classList.contains('dark'),
      currentClasses: document.documentElement.className
    });
  }
} 