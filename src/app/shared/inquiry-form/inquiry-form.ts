import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, OnDestroy, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { siteContent } from '../../data/site-content';
import { InquiryPayload, InquiryService } from '../../services/inquiry.service';
import { ScrollRevealDirective } from '../scroll-reveal.directive';

type InquiryFormControls = {
  parent_name: FormControl<string>;
  phone: FormControl<string>;
  message: FormControl<string>;
  website: FormControl<string>;
};

type InquiryField = keyof InquiryFormControls;
type InquiryStatus = 'form' | 'sending' | 'success' | 'error';

const phonePattern = /^[6-9]\d{9}$/;

@Component({
  selector: 'app-inquiry-form',
  imports: [ReactiveFormsModule, NgOptimizedImage, ScrollRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './inquiry-form.html',
  styleUrl: './inquiry-form.scss',
})
export class EnquiryFormComponent implements OnDestroy {
  protected readonly content = siteContent;
  protected readonly status = signal<InquiryStatus>('form');
  protected readonly shakeForm = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly confettiPieces = Array.from({ length: 12 }, (_, index) => index);
  protected readonly whatsappHref = `https://wa.me/${siteContent.whatsappNumber}?text=Hello%20Kidzee%20Jankipuram%2C%20I%20want%20to%20know%20about%20admissions.`;

  protected readonly form = new FormGroup<InquiryFormControls>({
    parent_name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)],
    }),
    phone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(phonePattern)],
    }),
    message: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(300)] }),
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
    return this.form.controls[field].touched;
  }

  protected fieldError(field: InquiryField): string | null {
    const errors = this.form.controls[field].errors;
    if (!this.isFieldErrorVisible(field) || !errors) {
      return null;
    }

    const validation = siteContent.inquiryForm.validation;
    if (errors['required'] || errors['requiredTrue']) {
      return validation.required;
    }
    if (errors['minlength']) {
      return validation.minLength;
    }
    if (errors['pattern']) {
      return validation.phone;
    }
    if (errors['maxlength']) {
      return validation.messageMaxLength;
    }
    return null;
  }

  protected async submit(): Promise<void> {
    if (this.status() === 'sending') {
      return;
    }

    const values = this.form.getRawValue();
    if (values.website.trim()) {
      this.form.reset();
      this.status.set('success');
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.triggerShake();
      this.focusFirstInvalidField();
      return;
    }

    this.status.set('sending');
    const payload: InquiryPayload = {
      parent_name: values.parent_name.trim(),
      phone: values.phone.trim(),
      message: values.message.trim(),
    };

    try {
      await this.inquiryService.send(payload);
    } catch (error: unknown) {
      const emailjsError =
        typeof error === 'object' && error !== null
          ? error
          : null;
      console.error('EmailJS inquiry failed:', {
        text: emailjsError && 'text' in emailjsError ? emailjsError.text : undefined,
        status: emailjsError && 'status' in emailjsError ? emailjsError.status : undefined,
      });
      this.errorMessage.set(siteContent.inquiryForm.errorMessage);
      this.status.set('error');
      return;
    }

    this.form.reset();
    this.status.set('success');
  }

  protected retry(): void {
    this.status.set('form');
    this.errorMessage.set('');
  }

  protected startAnotherInquiry(): void {
    this.form.reset();
    this.errorMessage.set('');
    this.status.set('form');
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
    ];
    const firstInvalid = fields.find((field) => this.form.controls[field].invalid);
    if (firstInvalid) {
      this.host.nativeElement.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
    }
  }
}
