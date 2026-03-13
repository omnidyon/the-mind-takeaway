import { Component } from '@angular/core';
import { Button } from '../../core/components/button/button';
import { SectionHeading } from '../../core/components/section-heading/section-heading';
import { SERVICES } from '../../data/services.data';
import { Service } from '../../core/models/service.model';

@Component({
  selector: 'app-services',
  standalone: true,
  // imports: [Button, SectionHeading],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  readonly services: Service[] = SERVICES;
}
