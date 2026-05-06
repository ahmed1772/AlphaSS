import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Card } from '../card/card';

@Component({
  selector: 'app-ourservices',
  standalone: true,
  imports: [CommonModule, Card],
  templateUrl: './ourservices.html',
  styleUrls: ['./ourservices.css']
})
export class Ourservices {

  services = [
    {
      title: 'Web Development',
      desc: 'Modern, responsive websites and applications built with the latest technologies.'
    },
    {
      title: 'Mobile Development',
      desc: 'Native and cross-platform mobile apps for iOS and Android devices.'
    },
    {
      title: 'UI/UX Design',
      desc: 'Beautiful and intuitive designs that enhance user experience and engagement.'
    },
    {
      title: 'Digital Marketing',
      desc: 'Strategic marketing solutions to help your business reach and engage customers.'
    },
    {
      title: 'Cloud Solutions',
      desc: 'Scalable cloud infrastructure and deployment solutions for modern applications.'
    },
    {
      title: 'Consulting',
      desc: 'Expert guidance and strategy to help you make informed technology decisions.'
    }
  ];

  @HostListener('window:scroll', [])
  onScroll() {
    this.checkScroll();
  }

  checkScroll() {
    const elements = document.querySelectorAll('.reveal, .reveal-card');

    elements.forEach((el: any) => {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const isVisible = rect.top < windowHeight - 100 && rect.bottom > 0;

      if (isVisible) {
        el.classList.add('show');
      } else {
        el.classList.remove('show');
      }
    });
  }
}