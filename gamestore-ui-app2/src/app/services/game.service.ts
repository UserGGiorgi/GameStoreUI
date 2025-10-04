import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Game } from '../models/game.model';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private apiUrl = 'https://localhost:7167/api/games';
  private currentLanguage = 'en';

  constructor(private http: HttpClient) { }

  setLanguage(language: string): void {
    this.currentLanguage = language;
    localStorage.setItem('preferredLanguage', language);
  }

  getCurrentLanguage(): string {
    return this.currentLanguage;
  }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Accept-Language': this.currentLanguage
    });
  }

  getAllGames(): Observable<Game[]> {
    console.log('🔗 Fetching games from API:', this.apiUrl);
    console.log('🌐 Using language:', this.currentLanguage);

    return this.http.get<Game[]>(this.apiUrl, {
      headers: this.getHeaders()
    });
  }

  getGameById(id: number): Observable<Game> {
    return this.http.get<Game>(`${this.apiUrl}/${id}`, {
      headers: this.getHeaders()
    });
  }
}
