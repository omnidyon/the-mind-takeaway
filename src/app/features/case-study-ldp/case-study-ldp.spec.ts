import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CaseStudyLdp } from './case-study-ldp';

describe('CaseStudyLdp', () => {
  let fixture: ComponentFixture<CaseStudyLdp>;
  let component: CaseStudyLdp;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CaseStudyLdp],
    }).compileComponents();

    fixture = TestBed.createComponent(CaseStudyLdp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have a form with 3 fields', () => {
    expect(component.form.contains('firstName')).toBe(true);
    expect(component.form.contains('lastName')).toBe(true);
    expect(component.form.contains('email')).toBe(true);
  });

  it('should not submit when form is invalid', () => {
    component.onSubmit();
    expect(component.submitted()).toBe(false);
  });

  it('should submit when form is valid', () => {
    component.form.patchValue({
      firstName: 'Test',
      lastName: 'User',
      email: 'test@example.com',
    });
    component.onSubmit();
    expect(component.submitted()).toBe(true);
  });
});
