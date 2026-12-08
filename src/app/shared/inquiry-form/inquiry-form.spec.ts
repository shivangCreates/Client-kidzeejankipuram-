import { TestBed } from '@angular/core/testing';
import { InquiryPayload, InquiryService } from '../../services/inquiry.service';
import { InquiryFormComponent } from './inquiry-form';

describe('InquiryFormComponent', () => {
  let send: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    window.localStorage.removeItem('kidzee_inquiry_last_sent_at');
    send = vi.fn(async (_payload: InquiryPayload) => undefined);
    await TestBed.configureTestingModule({
      imports: [InquiryFormComponent],
      providers: [{ provide: InquiryService, useValue: { send } }],
    }).compileComponents();
  });

  afterEach(() => {
    window.localStorage.removeItem('kidzee_inquiry_last_sent_at');
  });

  it('shows validation errors and focuses the first invalid field on submit', () => {
    const fixture = TestBed.createComponent(InquiryFormComponent);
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

  it('treats a filled honeypot as success without sending the inquiry', () => {
    const fixture = TestBed.createComponent(InquiryFormComponent);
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
