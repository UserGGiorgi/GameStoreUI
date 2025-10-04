import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FooterContentComponent } from '../shared/footer-content/footer-content.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FooterContentComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent { }

