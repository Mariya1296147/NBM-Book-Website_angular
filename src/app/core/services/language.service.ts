
import { Injectable, signal } from '@angular/core';
import {
  translations,
  LanguageCode,
  TranslationKey
} from '../models/translations';

export type Language = LanguageCode;

@Injectable({
  providedIn: 'root'
})
export class LanguageService {

  private readonly storageKey = 'nbm-language';

  currentLanguage = signal<Language>(
    (localStorage.getItem(this.storageKey) as Language) || 'en'
  );

  translations = translations;

  setLanguage(language: Language): void {
    this.currentLanguage.set(language);
    localStorage.setItem(this.storageKey, language);
  }

  toggleLanguage(): void {
    const nextLanguage =
      this.currentLanguage() === 'en' ? 'bn' : 'en';

    this.setLanguage(nextLanguage);
  }

  translate(key: TranslationKey): string {
    return this.translations[this.currentLanguage()][key] || key;
  }
}
