import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Button } from './button';

describe('Button', () => {
  let fixture: ComponentFixture<Button>;
  let component: Button;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Button],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Button);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render as button by default', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('button')).toBeTruthy();
    expect(el.querySelector('a')).toBeFalsy();
  });

  it('should render as anchor when href is set', () => {
    fixture.componentRef.setInput('href', '/contact');
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('a')).toBeTruthy();
    expect(el.querySelector('button')).toBeFalsy();
  });

  it('should apply primary variant class by default', () => {
    const el = fixture.nativeElement as HTMLElement;
    const btn = el.querySelector('button');
    expect(btn?.classList.contains('btn--primary')).toBe(true);
  });

  it('should apply outline variant class', () => {
    fixture.componentRef.setInput('variant', 'outline');
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const btn = el.querySelector('button');
    expect(btn?.classList.contains('btn--outline')).toBe(true);
  });
});
