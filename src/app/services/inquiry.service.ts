import { Injectable } from '@angular/core';

export interface InquiryPayload {
  parent_name: string;
  phone: string;
  email: string;
  child_name: string;
  program: string;
  child_age: string;
  visit_date: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class InquiryService {
  send(_payload: InquiryPayload): Promise<void> {
    return Promise.reject(new Error('Inquiry submission service is not configured.'));
  }
}
