import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Footer } from './footer';

describe('Footer', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Footer);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display company name in copyright', async () => {
    const fixture = TestBed.createComponent(Footer);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('The Mind Takeaway LTD');
  });

  it('should render footer link groups', async () => {
    const fixture = TestBed.createComponent(Footer);
    await fixture.whenStable();
    const groups = fixture.nativeElement.querySelectorAll('.footer__links-group');
    expect(groups.length).toBe(3);
  });
});
