import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio.html',
  styleUrls: ['./portfolio.css']
})
export class Portfolio implements OnInit, OnDestroy {

  currentIndex = 0;
  intervalId!: ReturnType<typeof setInterval>;
  isAnimating = false;

  projects = [
    {
      title: 'Modern Business Platform',
      category: 'Web Development',
      desc: 'Premium responsive platform with modern UI/UX.',
      images: [
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200',
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200',
        'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200'
      ]
    },
    {
      title: 'Creative Agency Website',
      category: 'Branding',
      desc: 'Elegant digital experience for creative studios.',
      images: [
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200',
        'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=1200',
        'https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=1200'
      ]
    },
    {
      title: 'Mobile App Dashboard',
      category: 'UI/UX Design',
      desc: 'Interactive analytics dashboard.',
      images: [
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200',
        'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=1200',
        'https://images.unsplash.com/photo-1555421689-491a97ff2040?q=80&w=1200'
      ]
    },
    {
      title: 'E-Commerce Experience',
      category: 'Development',
      desc: 'Modern shopping platform UX.',
      images: [
        'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=1200',
        'https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1200',
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200'
      ]
    },
    {
      title: 'Finance Dashboard',
      category: 'Dashboard',
      desc: 'Advanced analytics system.',
      images: [
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200',
        'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1200',
        'https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1200'
      ]
    },
    {
      title: 'Creative Portfolio',
      category: 'Portfolio',
      desc: 'Minimal portfolio experience.',
      images: [
        'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1200',
        'https://images.unsplash.com/photo-1526498460520-4c246339dccb?q=80&w=1200',
        'https://images.unsplash.com/photo-1507149833265-60c372daea22?q=80&w=1200'
      ]
    },
    {
      title: 'AI SaaS Platform',
      category: 'Artificial Intelligence',
      desc: 'AI-powered automation platform.',
      images: [
        'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200',
        'https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=1200',
        'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200'
      ]
    },
    {
      title: 'Startup Landing Page',
      category: 'Marketing',
      desc: 'High-conversion landing page.',
      images: [
        'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1200',
        'https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?q=80&w=1200',
        'https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=1200'
      ]
    },
    {
      title: 'Social Media Platform',
      category: 'App Design',
      desc: 'Interactive social network UI.',
      images: [
        'https://images.unsplash.com/photo-1516321165247-4aa89a48be28?q=80&w=1200',
        'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200',
        'https://images.unsplash.com/photo-1522199710521-72d69614c702?q=80&w=1200'
      ]
    }
  ];

  ngOnInit() {
    this.startAutoSlide();
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }

  startAutoSlide() {
    clearInterval(this.intervalId);

    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 3000);
  }

  nextSlide() {
    if (this.isAnimating) return;

    this.isAnimating = true;

    this.currentIndex =
      (this.currentIndex + 1) % this.projects.length;

    setTimeout(() => {
      this.isAnimating = false;
    }, 1200);
  }

  prevSlide() {
    if (this.isAnimating) return;

    this.isAnimating = true;

    this.currentIndex =
      (this.currentIndex - 1 + this.projects.length) %
      this.projects.length;

    setTimeout(() => {
      this.isAnimating = false;
    }, 1200);
  }

  goToSlide(index: number) {
    if (this.isAnimating) return;

    this.currentIndex = index;
    this.startAutoSlide(); // Reset timer on manual click
  }
}