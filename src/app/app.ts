import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from "./nav/nav";
import { Home } from "./home/home";
import { Whoweare } from "./whoweare/whoweare";
import { Ourservices } from "./ourservices/ourservices";
import { Testmonial } from "./testmonial/testmonial";
import { Portfolio } from './portfolio/portfolio';
import { Team } from "./team/team";
import { Advantage } from "./advantage/advantage";
import { Contact } from "./contact/contact";
import { Footer } from "./footer/footer";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Nav, Home, Whoweare, Ourservices, Testmonial, Portfolio, Team, Advantage, Contact, Footer],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('AlphaSS');
  
}