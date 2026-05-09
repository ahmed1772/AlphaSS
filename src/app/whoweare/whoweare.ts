import {
  Component,
  AfterViewInit,
  ElementRef,
  Inject,
  PLATFORM_ID
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

import { Testmonial } from '../testmonial/testmonial';

@Component({
  selector: 'app-whoweare',
  standalone: true,
  templateUrl: './whoweare.html',
  styleUrls: ['./whoweare.css']
})

export class Whoweare implements AfterViewInit {

  constructor(
    private el: ElementRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const section = this.el.nativeElement.querySelector('.who-section');
      if (section) section.classList.add('show');
    }
  }

  projectsDone = 150;
  happyClients = 500;
  yearsExperience = 10;
  teamExperts = 50;
}