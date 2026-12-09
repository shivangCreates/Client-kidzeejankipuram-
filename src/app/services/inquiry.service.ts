import emailjs from '@emailjs/browser';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

export interface InquiryPayload {
  parent_name: string;
  phone: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class InquiryService {
  send(payload: InquiryPayload): Promise<void> {
    return emailjs.send(
      environment.emailjsServiceId,
      environment.emailjsTemplateId,
      {
        parent_name: payload.parent_name,
        phone: payload.phone,
        message: payload.message,
      },
      environment.emailjsPublicKey,
    ).then(() => undefined);
  }
}
