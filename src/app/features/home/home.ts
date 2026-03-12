import { Component, computed, DestroyRef, inject, signal, afterNextRender } from '@angular/core';
import { Button } from '../../core/components/button/button';
import { SectionHeading } from '../../core/components/section-heading/section-heading';
import { SERVICES } from '../../data/services.data';
import { TESTIMONIALS } from '../../data/testimonials.data';
import { SOCIAL_LINKS } from '../../data/site.data';
import { CLIENTS } from '../../data/clients.data';
import { Service } from '../../core/models/service.model';
import { Testimonial } from '../../core/models/testimonial.model';
import { Client } from '../../core/models/client.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Button, SectionHeading],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly destroyRef = inject(DestroyRef);

  readonly services: Service[] = SERVICES.slice(0, 4);
  readonly testimonials: Testimonial[] = TESTIMONIALS.filter((t) => t.quote);
  readonly currentTestimonialIndex = signal(0);
  readonly currentTestimonial = computed(() => this.testimonials[this.currentTestimonialIndex()]);
  readonly clients: Client[] = CLIENTS;
  readonly spotifyUrl = SOCIAL_LINKS.spotify;
  readonly newsletterEmail = signal('');

  constructor() {
    afterNextRender(() => {
      const interval = setInterval(() => {
        this.currentTestimonialIndex.update(
          (i) => (i + 1) % this.testimonials.length,
        );
      }, 6000);

      this.destroyRef.onDestroy(() => clearInterval(interval));
    });
  }
}
