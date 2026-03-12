import { Component, ElementRef, afterNextRender, viewChild } from '@angular/core';
import { SectionHeading } from '../../core/components/section-heading/section-heading';
import { TEAM } from '../../data/team.data';
import { TeamMember } from '../../core/models/team-member.model';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [SectionHeading],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  readonly team: TeamMember[] = TEAM;
  readonly heroVideo = viewChild<ElementRef<HTMLVideoElement>>('heroVideo');

  constructor() {
    afterNextRender(() => {
      const video = this.heroVideo()?.nativeElement;
      if (video) {
        video.muted = true;
        video.volume = 0;
      }
    });
  }
}
