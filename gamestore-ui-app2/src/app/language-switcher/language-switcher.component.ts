// language-switcher/language-switcher.component.ts
import { Component } from '@angular/core';
import { LanguageService } from '../services/language.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Add this

@Component({
  selector: 'app-language-switcher',
  standalone: true,
  imports: [CommonModule, FormsModule], // Add FormsModule here
  template: `
    <div class="language-switcher">
      <select [(ngModel)]="currentLanguage" (change)="onLanguageChange()" class="language-select">
        <option *ngFor="let lang of languages" [value]="lang.code">
          {{lang.flag}} {{lang.name}}
        </option>
      </select>
    </div>
  `,
  styles: [`
    .language-switcher {
      display: inline-block;
    }
    .language-select {
      padding: 0.5rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      background: white;
      cursor: pointer;
    }
  `]
})
export class LanguageSwitcherComponent {
  languages = this.languageService.getSupportedLanguages();
  currentLanguage = this.languageService.getCurrentLanguage();

  constructor(private languageService: LanguageService) { }

  onLanguageChange(): void {
    this.languageService.setLanguage(this.currentLanguage);
    location.reload(); // Simple approach - reload to apply language
  }
}
