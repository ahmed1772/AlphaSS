import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  selectedService: string = '';
  selectedBudget: string = '';

  services: string[] = ['Product design', 'Web design', 'Branding', 'Development'];
  budgets: string[] = ['$10k-$20k', '$20k-$30k', '$30k-$40k', 'above $40k'];

  selectService(service: string) {
    this.selectedService = service;
  }

  selectBudget(budget: string) {
    this.selectedBudget = budget;
  }

  onSubmit() {
    console.log('Form submitted:', {
      service: this.selectedService,
      budget: this.selectedBudget
    });
  }
}
