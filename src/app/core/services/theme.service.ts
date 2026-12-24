
import { Injectable, signal, effect } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  private readonly storageKey = 'nbm-theme';

  currentTheme = signal<Theme>(
    (localStorage.getItem(this.storageKey) as Theme) || 'light'
  );

  constructor() {
    effect(() => {
      const theme = this.currentTheme();

      document.documentElement.setAttribute(
        'data-theme',
        theme
      );

      localStorage.setItem(this.storageKey, theme);
    });
  }

  setTheme(theme: Theme): void {
    this.currentTheme.set(theme);
  }

  toggleTheme(): void {
    this.setTheme(
      this.currentTheme() === 'light' ? 'dark' : 'light'
    );
  }
}
