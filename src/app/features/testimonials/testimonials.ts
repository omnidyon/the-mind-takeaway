import { Component } from '@angular/core';
import { TESTIMONIALS } from '../../data/testimonials.data';
import { Testimonial } from '../../core/models/testimonial.model';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
})
export class Testimonials {
  readonly testimonials: Testimonial[] = TESTIMONIALS;
}
