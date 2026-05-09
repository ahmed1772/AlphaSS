import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [],
  templateUrl: './nav.html',
  styleUrls: ['./nav.css']
})
export class Nav {

  activeSection: string = 'homeSection';
  scrollProgress: number = 0;

  toggleTheme() {
    document.body.classList.toggle('dark-mode');
  }

  scrollTo(sectionId: string) {
    const el = document.getElementById(sectionId);

    if (!el) return;

    this.activeSection = sectionId;

    const yOffset = -80; // عشان الـ navbar fixed
    const y =
      el.getBoundingClientRect().top +
      window.pageYOffset +
      yOffset;

    window.scrollTo({
      top: y,
      behavior: 'smooth'
    });
  }

  @HostListener('window:scroll', [])
  onScroll() {

    const sections = [
      'homeSection',
      'whoSection',
      'servicesSection',
      'portfolioSection',
      'teamSection',
      'contactSection'
    ];

    const offset = window.innerHeight / 2;
    let current = this.activeSection;

    for (const id of sections) {
      const el = document.getElementById(id);

      if (!el) continue;

      const rect = el.getBoundingClientRect();

      if (rect.top <= offset && rect.bottom >= offset) {
        current = id;
        break;
      }
    }

    this.activeSection = current;

    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    this.scrollProgress =
      docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  }
}