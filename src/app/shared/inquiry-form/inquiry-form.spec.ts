import { TestBed } from '@angular/core/testing';
import { InquiryPayload, InquiryService } from '../../services/inquiry.service';
import { EnquiryFormComponent } from './inquiry-form';

describe('EnquiryFormComponent', () => {
  let send: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    send = vi.fn(async (_payload: InquiryPayload) => undefined);
    await TestBed.configureTestingModule({
      imports: [EnquiryFormComponent],
      providers: [{ provide: InquiryService, useValue: { send } }],
    }).compileComponents();
  });

  it('shows validation errors and focuses the first invalid field on submit', () => {
    const fixture = TestBed.createComponent(EnquiryFormComponent);
    fixture.detectChanges();

    const nativeElement = fixture.nativeElement as HTMLElement;
    const submitButton = nativeElement.querySelector<HTMLButtonElement>('[type="submit"]');
    if (!submitButton) {
      throw new Error('Expected the form submit button to render.');
    }
    submitButton.click();
    fixture.detectChanges();

    expect(nativeElement.querySelector('#parent_name-error')).toBeTruthy();
    expect(document.activeElement?.id).toBe('parent_name');
    expect(send).not.toHaveBeenCalled();
  });

  it('collects only the requested fields and the hidden honeypot', () => {
    const fixture = TestBed.createComponent(EnquiryFormComponent);
    fixture.detectChanges();

    const nativeElement = fixture.nativeElement as HTMLElement;
    const controlNames = Array.from(nativeElement.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea'))
      .map((control) => control.getAttribute('formControlName'));
    expect(controlNames).toEqual(['parent_name', 'phone', 'message', 'website']);
  });

  it('shows a field error only after that field is touched', () => {
    const fixture = TestBed.createComponent(EnquiryFormComponent);
    fixture.detectChanges();

    const nativeElement = fixture.nativeElement as HTMLElement;
    const parentName = nativeElement.querySelector<HTMLInputElement>('#parent_name');
    if (!parentName) {
      throw new Error('Expected the parent name field to render.');
    }

    expect(nativeElement.querySelector('#parent_name-error')).toBeNull();
    parentName.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(nativeElement.querySelector('#parent_name-error')).toBeTruthy();
  });

  it('rejects phone numbers outside the Indian mobile pattern after touch', () => {
    const fixture = TestBed.createComponent(EnquiryFormComponent);
    fixture.detectChanges();

    const nativeElement = fixture.nativeElement as HTMLElement;
    const phone = nativeElement.querySelector<HTMLInputElement>('#phone');
    if (!phone) {
      throw new Error('Expected the phone field to render.');
    }

    phone.value = '5123456789';
    phone.dispatchEvent(new Event('input', { bubbles: true }));
    phone.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(nativeElement.querySelector('#phone-error')?.textContent).toContain('valid 10-digit mobile number');
  });

  it('sends the enquiry and resets the form after success', async () => {
    const fixture = TestBed.createComponent(EnquiryFormComponent);
    fixture.detectChanges();

    const nativeElement = fixture.nativeElement as HTMLElement;
    const parentName = nativeElement.querySelector<HTMLInputElement>('#parent_name');
    const phone = nativeElement.querySelector<HTMLInputElement>('#phone');
    const message = nativeElement.querySelector<HTMLTextAreaElement>('#message');
    const submitButton = nativeElement.querySelector<HTMLButtonElement>('[type="submit"]');
    if (!parentName || !phone || !message || !submitButton) {
      throw new Error('Expected all enquiry controls to render.');
    }
    let finishSending: (() => void) | undefined;
    send.mockImplementation(() => new Promise<void>((resolve) => {
      finishSending = resolve;
    }));

    parentName.value = 'Asha Sharma';
    parentName.dispatchEvent(new Event('input', { bubbles: true }));
    phone.value = '9876543210';
    phone.dispatchEvent(new Event('input', { bubbles: true }));
    message.value = 'Please contact me.';
    message.dispatchEvent(new Event('input', { bubbles: true }));
    submitButton.click();
    fixture.detectChanges();
    expect(submitButton.disabled).toBe(true);
    expect(submitButton.textContent).toContain('Sending...');
    if (!finishSending) {
      throw new Error('Expected the enquiry submission to start.');
    }
    finishSending();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(send).toHaveBeenCalledWith({
      parent_name: 'Asha Sharma',
      phone: '9876543210',
      message: 'Please contact me.',
    });
    expect(nativeElement.textContent).toContain('Thank you! We will contact you soon.');

    nativeElement.querySelector<HTMLButtonElement>('.inquiry-result__again')?.click();
    fixture.detectChanges();
    expect(nativeElement.querySelector<HTMLInputElement>('#parent_name')?.value).toBe('');
  });

  it('shows the requested message when the email service fails', async () => {
    const fixture = TestBed.createComponent(EnquiryFormComponent);
    fixture.detectChanges();
    send.mockRejectedValueOnce(new Error('EmailJS unavailable'));

    const nativeElement = fixture.nativeElement as HTMLElement;
    const parentName = nativeElement.querySelector<HTMLInputElement>('#parent_name');
    const phone = nativeElement.querySelector<HTMLInputElement>('#phone');
    const submitButton = nativeElement.querySelector<HTMLButtonElement>('[type="submit"]');
    if (!parentName || !phone || !submitButton) {
      throw new Error('Expected all enquiry controls to render.');
    }
    parentName.value = 'Asha Sharma';
    parentName.dispatchEvent(new Event('input', { bubbles: true }));
    phone.value = '9876543210';
    phone.dispatchEvent(new Event('input', { bubbles: true }));
    submitButton.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(nativeElement.textContent).toContain('Something went wrong. Please try again or WhatsApp us.');
    expect(nativeElement.textContent).toContain('WhatsApp us');
  });

  it('treats a filled honeypot as success without sending the inquiry', () => {
    const fixture = TestBed.createComponent(EnquiryFormComponent);
    fixture.detectChanges();
    const nativeElement = fixture.nativeElement as HTMLElement;
    const honeypot = nativeElement.querySelector<HTMLInputElement>('#website');
    if (!honeypot) {
      throw new Error('Expected the honeypot field to render.');
    }

    honeypot.value = 'automated submission';
    honeypot.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();
    const submitButton = nativeElement.querySelector<HTMLButtonElement>('[type="submit"]');
    if (!submitButton) {
      throw new Error('Expected the form submit button to render.');
    }
    submitButton.click();
    fixture.detectChanges();

    expect(nativeElement.querySelector('.inquiry-result--success')).toBeTruthy();
    expect(send).not.toHaveBeenCalled();
  });
});
