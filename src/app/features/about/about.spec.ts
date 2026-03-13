import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { About } from './about';

describe('About', () => {
  let fixture: ComponentFixture<About>;
  let component: About;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [About, RouterModule.forRoot([])],
    }).compileComponents();

    fixture = TestBed.createComponent(About);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have team members', () => {
    expect(component.team.length).toBeGreaterThan(0);
  });

  it('should render team member names', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).toContain('Mira Culic Griffiths');
    expect(el.textContent).toContain('Peter Griffiths');
  });
});
