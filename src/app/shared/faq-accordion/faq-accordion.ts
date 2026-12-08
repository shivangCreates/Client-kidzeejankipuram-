import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { FAQItem } from '../../data/site-content';

@Component({
  selector: 'app-faq-accordion',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './faq-accordion.html',
  styleUrl: './faq-accordion.scss',
})
export class FaqAccordionComponent {
  readonly faqs = input<readonly FAQItem[]>([]);
  protected readonly openIndex = signal<number | null>(null);

  protected toggle(index: number): void {
    this.openIndex.update((open) => open === index ? null : index);
  }
}
