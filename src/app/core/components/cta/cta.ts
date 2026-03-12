import { Component, input } from '@angular/core';
import { Button } from '../button/button';

@Component({
  selector: 'app-cta',
  standalone: true,
  imports: [Button],
  templateUrl: './cta.html',
  styleUrl: './cta.scss',
})
export class Cta {
  readonly title = input.required<string>();
  readonly text = input<string | undefined>(undefined);
  readonly buttonLabel = input('Get in Touch');
  readonly buttonLink = input('/contact');
}
