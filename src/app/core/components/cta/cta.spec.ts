import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Cta } from './cta';

describe('Cta', () => {
  let fixture: ComponentFixture<Cta>;
  let component: Cta;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cta],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Cta);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('title', 'Ready to transform?');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the title', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.cta__title')?.textContent?.trim()).toBe('Ready to transform?');
  });

  it('should show text when provided', () => {
    fixture.componentRef.setInput('text', 'Some description');
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.cta__text')?.textContent?.trim()).toBe('Some description');
  });

  it('should not render text when not provided', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.cta__text')).toBeFalsy();
  });

  it('should render a button', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.btn')).toBeTruthy();
  });
});
