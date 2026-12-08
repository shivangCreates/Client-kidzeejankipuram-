import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-section-title',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './section-title.html',
  styleUrl: './section-title.scss',
})
export class SectionTitleComponent {
  readonly label = input('');
  readonly heading = input('');
  readonly highlight = input('');
  readonly ending = input('');
  readonly subtitle = input('');
  readonly centered = input(false);
}
