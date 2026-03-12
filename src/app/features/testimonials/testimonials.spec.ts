import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Testimonials } from './testimonials';

describe('Testimonials', () => {
  let fixture: ComponentFixture<Testimonials>;
  let component: Testimonials;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Testimonials],
    }).compileComponents();

    fixture = TestBed.createComponent(Testimonials);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have testimonials', () => {
    expect(component.testimonials.length).toBeGreaterThan(0);
  });

  it('should render testimonial names', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).toContain('Shaili Pankaj');
  });
});
