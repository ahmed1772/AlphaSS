import {
  Component,
  OnInit,
  OnDestroy
} from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testmonial',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testmonial.html',
  styleUrls: ['./testmonial.css']
})
export class Testmonial implements OnInit, OnDestroy {

  currentIndex = 0;
  intervalId!: ReturnType<typeof setInterval>;

  testimonials = [
    {
      name: 'Michael Carter',
      role: 'CEO - NexaSoft',
      image: 'https://i.pravatar.cc/150?img=12',
      text: 'Working with AlphaSS completely transformed our digital presence. The attention to detail and performance optimization were outstanding.'
    },
    {
      name: 'Sophia Williams',
      role: 'Marketing Director',
      image: 'https://i.pravatar.cc/150?img=32',
      text: 'The team delivered a premium experience from start to finish. Everything felt modern, fast, and visually stunning.'
    },
    {
      name: 'Daniel Johnson',
      role: 'Startup Founder',
      image: 'https://i.pravatar.cc/150?img=15',
      text: 'One of the best development teams we have worked with. Communication, UI quality, and responsiveness exceeded expectations.'
    }
  ];

  ngOnInit() {
    this.startSlider();
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  startSlider() {
    if (this.intervalId) clearInterval(this.intervalId);
    this.intervalId = setInterval(() => {
      this.currentIndex =
        (this.currentIndex + 1) % this.testimonials.length;
    }, 3000); 
  }

  setSlide(index: number) {
    this.currentIndex = index;
    this.startSlider(); // Reset timer on manual click
  }
}