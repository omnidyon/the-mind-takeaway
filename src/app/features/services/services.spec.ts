import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Services } from './services';

describe('Services', () => {
  let fixture: ComponentFixture<Services>;
  let component: Services;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Services],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Services);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have 4 services', () => {
    expect(component.services.length).toBe(4);
  });

  it('should render service titles', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).toContain('Executive Coaching');
    expect(el.textContent).toContain('Workshops and Training');
  });
});
