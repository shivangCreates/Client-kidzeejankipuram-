import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-page-banner',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './page-banner.html',
  styleUrl: './page-banner.scss',
})
export class PageBannerComponent {
  readonly eyebrow = input('');
  readonly title = input('');
  readonly description = input('');
}
