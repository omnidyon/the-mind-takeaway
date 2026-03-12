import { Component } from '@angular/core';
import { SectionHeading } from '../../core/components/section-heading/section-heading';
import { Cta } from '../../core/components/cta/cta';

@Component({
  selector: 'app-retreat',
  standalone: true,
  imports: [SectionHeading, Cta],
  templateUrl: './retreat.html',
  styleUrl: './retreat.scss',
})
export class Retreat {}
