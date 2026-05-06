import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from "./nav/nav";
import { Home } from "./home/home";
import { Whoweare } from "./whoweare/whoweare";
import { Ourservices } from "./ourservices/ourservices";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Nav, Home, Whoweare, Ourservices],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('AlphaSS');
  
}