import { TestBed } from '@angular/core/testing';
import { InquiryPayload, InquiryService } from './inquiry.service';

describe('InquiryService', () => {
  it('rejects until a real inquiry delivery service is configured', async () => {
    await TestBed.configureTestingModule({ providers: [InquiryService] }).compileComponents();
    const service = TestBed.inject(InquiryService);
    const payload: InquiryPayload = {
      parent_name: 'Asha Sharma',
      phone: '9876543210',
      email: 'asha@example.com',
      child_name: 'Aarav',
      program: 'Playgroup',
      child_age: '2-3 years',
      visit_date: '',
      message: '',
    };

    await expect(service.send(payload)).rejects.toThrow('Inquiry submission service is not configured.');
  });
});
