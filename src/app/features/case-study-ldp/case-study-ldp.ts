import { Component, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Button } from '../../core/components/button/button';

@Component({
  selector: 'app-case-study-ldp',
  standalone: true,
  imports: [ReactiveFormsModule, Button],
  templateUrl: './case-study-ldp.html',
  styleUrl: './case-study-ldp.scss',
})
export class CaseStudyLdp {
  readonly submitted = signal(false);
  readonly form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.submitted.set(true);
    }
  }
}
