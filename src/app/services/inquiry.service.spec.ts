import emailjs from '@emailjs/browser';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../environments/environment';
import { InquiryPayload, InquiryService } from './inquiry.service';

describe('InquiryService', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('sends the enquiry using the configured EmailJS service, template, and public key', async () => {
    const send = vi.spyOn(emailjs, 'send').mockResolvedValue(new emailjs.EmailJSResponseStatus(200, 'OK'));
    await TestBed.configureTestingModule({ providers: [InquiryService] }).compileComponents();
    const service = TestBed.inject(InquiryService);
    const payload: InquiryPayload = {
      parent_name: 'Asha Sharma',
      phone: '9876543210',
      message: '',
    };

    await service.send(payload);

    expect(send).toHaveBeenCalledWith(
      'service_y8hzp5l',
      'template_1fynhvk',
      payload,
      environment.emailjsPublicKey,
    );
  });
});
