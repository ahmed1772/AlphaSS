import { Component, AfterViewInit, ElementRef } from '@angular/core';

@Component({
  selector: 'app-whoweare',
  templateUrl: './whoweare.html',
  styleUrls: ['./whoweare.css']
})
export class Whoweare implements AfterViewInit {

  constructor(private el: ElementRef) {}

  ngAfterViewInit(): void {
    const section = this.el.nativeElement.querySelector('.who-section');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            section.classList.add('show');
          } else {
            section.classList.remove('show'); 
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
  }

  projectsDone = 150;
  happyClients = 500;
  yearsExperience = 10;
  teamExperts = 50;
}