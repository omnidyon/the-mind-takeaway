import { Component } from '@angular/core';
import { Button } from '../../core/components/button/button';

@Component({
  selector: 'app-retreat',
  standalone: true,
  imports: [Button],
  templateUrl: './retreat.html',
  styleUrl: './retreat.scss',
})
export class Retreat {}
