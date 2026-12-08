import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-wave-divider',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[style.height.px]': 'height()',
    '[style.margin-bottom.px]': '-height()',
  },
  templateUrl: './wave-divider.html',
  styleUrl: './wave-divider.scss',
})
export class WaveDividerComponent {
  readonly color = input('var(--surface)');
  readonly flip = input(false);
  readonly height = input(56);
}
