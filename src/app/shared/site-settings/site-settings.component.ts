
import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-site-settings',
  standalone: true,
  imports: [],
  templateUrl: './site-settings.component.html',
  styleUrl: './site-settings.component.scss'
})
export class SiteSettingsComponent {

  languageService = inject(LanguageService);
  themeService = inject(ThemeService);

  changeLanguage(): void {
    this.languageService.toggleLanguage();
  }

  changeTheme(): void {
    this.themeService.toggleTheme();
  }
}
