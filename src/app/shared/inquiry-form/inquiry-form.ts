import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, OnDestroy, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { siteContent } from '../../data/site-content';
import { InquiryPayload, InquiryService } from '../../services/inquiry.service';
import { ScrollRevealDirective } from '../scroll-reveal.directive';

type InquiryFormControls = {
  parent_name: FormControl<string>;
  phone: FormControl<string>;
  email: FormControl<string>;
  child_name: FormControl<string>;
  program: FormControl<string>;
  child_age: FormControl<string>;
  visit_date: FormControl<string>;
  message: FormControl<string>;
  consent: FormControl<boolean>;
  website: FormControl<string>;
};

type InquiryField = keyof InquiryFormControls;
type InquiryStatus = 'form' | 'sending' | 'success' | 'error';

const namePattern = /^[\p{L}]+(?: +[\p{L}]+)*$/u;
const phonePattern = /^[6-9]\d{9}$/;
const rateLimitKey = 'kidzee_inquiry_last_sent_at';
const rateLimitDuration = 30_000;

const notPastDate: ValidatorFn = (control) => {
  const value = typeof control.value === 'string' ? control.value : '';
  return value && value < localDateValue(new Date()) ? { pastDate: true } : null;
};

const notSunday: ValidatorFn = (control) => {
  const value = typeof control.value === 'string' ? control.value : '';
  if (!value) {
    return null;
  }
  const day = new Date(`${value}T00:00:00`).getDay();
  return day === 0 ? { sunday: true } : null;
};

function localDateValue(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

@Component({
  selector: 'app-inquiry-form',
  imports: [ReactiveFormsModule, NgOptimizedImage, ScrollRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './inquiry-form.html',
  styleUrl: './inquiry-form.scss',
})
export class InquiryFormComponent implements OnDestroy {
  protected readonly content = siteContent;
  protected readonly status = signal<InquiryStatus>('form');
  protected readonly submitAttempted = signal(false);
  protected readonly shakeForm = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly today = localDateValue(new Date());
  protected readonly confettiPieces = Array.from({ length: 12 }, (_, index) => index);
  protected readonly whatsappHref = `https://wa.me/${siteContent.whatsappNumber}?text=Hello%20Kidzee%20Jankipuram%2C%20I%20want%20to%20know%20about%20admissions.`;

  protected readonly form = new FormGroup<InquiryFormControls>({
    parent_name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2), Validators.pattern(namePattern)],
    }),
    phone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(phonePattern)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    child_name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2), Validators.pattern(namePattern)],
    }),
    program: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    child_age: new FormControl('', { nonNullable: true }),
    visit_date: new FormControl('', { nonNullable: true, validators: [notPastDate, notSunday] }),
    message: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(300)] }),
    consent: new FormControl(false, { nonNullable: true, validators: [Validators.requiredTrue] }),
    website: new FormControl('', { nonNullable: true }),
  });

  private readonly inquiryService = inject(InquiryService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private shakeTimeout?: number;

  ngOnDestroy(): void {
    if (this.shakeTimeout !== undefined) {
      window.clearTimeout(this.shakeTimeout);
    }
  }

  protected isFieldErrorVisible(field: InquiryField): boolean {
    return this.submitAttempted() || this.form.controls[field].touched;
  }

  protected fieldError(field: InquiryField): string | null {
    const errors = this.form.controls[field].errors;
    if (!this.isFieldErrorVisible(field) || !errors) {
      return null;
    }

    const validation = siteContent.inquiryForm.validation;
    if (errors['required'] || errors['requiredTrue']) {
      return field === 'consent' ? validation.consent : validation.required;
    }
    if (errors['minlength']) {
      return validation.minLength;
    }
    if (errors['pattern']) {
      return field === 'phone' ? validation.phone : validation.namePattern;
    }
    if (errors['email']) {
      return validation.email;
    }
    if (errors['pastDate']) {
      return validation.pastDate;
    }
    if (errors['sunday']) {
      return validation.sunday;
    }
    return null;
  }

  protected async submit(): Promise<void> {
    if (this.status() === 'sending') {
      return;
    }

    const values = this.form.getRawValue();
    if (values.website.trim()) {
      this.status.set('success');
      return;
    }

    this.submitAttempted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.triggerShake();
      this.focusFirstInvalidField();
      return;
    }

    const now = Date.now();
    const rateLimitError = this.reserveSubmissionWindow(now);
    if (rateLimitError) {
      this.errorMessage.set(rateLimitError);
      this.status.set('error');
      return;
    }

    this.status.set('sending');
    const payload: InquiryPayload = {
      parent_name: values.parent_name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      child_name: values.child_name.trim(),
      program: values.program,
      child_age: values.child_age,
      visit_date: values.visit_date,
      message: values.message.trim(),
    };

    try {
      await this.inquiryService.send(payload);
    } catch {
      this.errorMessage.set(`${siteContent.inquiryForm.errorPrefix} ${siteContent.school.phone}.`);
      this.status.set('error');
      return;
    }

    this.status.set('success');
  }

  protected retry(): void {
    this.status.set('form');
    this.errorMessage.set('');
  }

  protected startAnotherInquiry(): void {
    this.form.reset();
    this.submitAttempted.set(false);
    this.errorMessage.set('');
    this.status.set('form');
  }

  private reserveSubmissionWindow(now: number): string | null {
    try {
      const previousSubmission = Number(window.localStorage.getItem(rateLimitKey));
      const remaining = rateLimitDuration - (now - previousSubmission);
      if (Number.isFinite(previousSubmission) && previousSubmission > 0 && remaining > 0) {
        return siteContent.inquiryForm.rateLimitMessage.replace('{seconds}', String(Math.ceil(remaining / 1000)));
      }

      window.localStorage.setItem(rateLimitKey, String(now));
      return null;
    } catch {
      return siteContent.inquiryForm.storageError;
    }
  }

  private triggerShake(): void {
    this.shakeForm.set(false);
    if (this.shakeTimeout !== undefined) {
      window.clearTimeout(this.shakeTimeout);
    }
    requestAnimationFrame(() => this.shakeForm.set(true));
    this.shakeTimeout = window.setTimeout(() => this.shakeForm.set(false), 420);
  }

  private focusFirstInvalidField(): void {
    const fields: readonly InquiryField[] = [
      'parent_name',
      'phone',
      'email',
      'child_name',
      'program',
      'child_age',
      'visit_date',
      'message',
      'consent',
    ];
    const firstInvalid = fields.find((field) => this.form.controls[field].invalid);
    if (firstInvalid) {
      this.host.nativeElement.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
    }
  }
}
