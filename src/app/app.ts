// src/app/app.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent {
  onSearch(searchTerm: string): void {
    console.log('Search term:', searchTerm);
  }
}
