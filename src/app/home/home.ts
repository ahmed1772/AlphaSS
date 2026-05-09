import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  displayText: string = '';
  private phrases: string[] = [
    'Web Development',
    'UI/UX Design',
    'Cloud Solutions',
    'Data Analytics',
    'Technology Consulting',
    'Ongoing Maintenance & Support',
    'AI & Machine Learning'
  ];
  private currentPhraseIndex: number = 0;
  private isDeleting: boolean = false;
  private typingSpeed: number = 100;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.type();
  }

  type() {
    const currentFullText = this.phrases[this.currentPhraseIndex];
    
    if (this.isDeleting) {
      this.displayText = currentFullText.substring(0, this.displayText.length - 1);
    } else {
      this.displayText = currentFullText.substring(0, this.displayText.length + 1);
    }

    // Since we are in Zoneless mode, we need to manually mark for check
    this.cdr.markForCheck();

    let delta = this.typingSpeed;

    if (this.isDeleting) {
      delta /= 2; // Deleting is faster
    }

    if (!this.isDeleting && this.displayText === currentFullText) {
      delta = 2000; // Pause at the end of the word
      this.isDeleting = true;
    } else if (this.isDeleting && this.displayText === '') {
      this.isDeleting = false;
      this.currentPhraseIndex = (this.currentPhraseIndex + 1) % this.phrases.length;
      delta = 500; // Pause before starting next word
    }

    setTimeout(() => {
      this.type();
    }, delta);
  }
}
