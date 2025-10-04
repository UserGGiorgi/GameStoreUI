import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private currentLanguage = new BehaviorSubject<string>('en');
  public currentLanguage$ = this.currentLanguage.asObservable();

  private supportedLanguages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'ka', name: 'Georgian', flag: '🇬🇪' },
    { code: 'fr', name: 'French', flag: '🇫🇷' }
  ];

  constructor() {
    const savedLanguage = localStorage.getItem('preferredLanguage');
    if (savedLanguage && this.supportedLanguages.some(lang => lang.code === savedLanguage)) {
      this.currentLanguage.next(savedLanguage);
    }
  }

  getSupportedLanguages() {
    return this.supportedLanguages;
  }

  setLanguage(languageCode: string): void {
    if (this.supportedLanguages.some(lang => lang.code === languageCode)) {
      this.currentLanguage.next(languageCode);
      localStorage.setItem('preferredLanguage', languageCode);
    }
  }

  getCurrentLanguage(): string {
    return this.currentLanguage.value;
  }
}
