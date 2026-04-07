import { Component } from '@angular/core';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  envName = environment.name;
  apiUrl = environment.apiUrl;
  title = environment.appTitle;
  production = environment.production;
}