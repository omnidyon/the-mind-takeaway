import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SectionHeading } from './section-heading';

describe('SectionHeading', () => {
  let fixture: ComponentFixture<SectionHeading>;
  let component: SectionHeading;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SectionHeading],
    }).compileComponents();

    fixture = TestBed.createComponent(SectionHeading);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('title', 'Test Title');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the title', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.section-heading__title')?.textContent?.trim()).toBe('Test Title');
  });

  it('should show subtitle when provided', () => {
    fixture.componentRef.setInput('subtitle', 'Test Subtitle');
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.section-heading__subtitle')?.textContent?.trim()).toBe(
      'Test Subtitle'
    );
  });

  it('should not render subtitle when not provided', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.section-heading__subtitle')).toBeFalsy();
  });

  it('should render accent element', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.section-heading__accent')).toBeTruthy();
  });
});
