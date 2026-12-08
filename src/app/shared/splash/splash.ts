import { Component, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-splash',
  templateUrl: './splash.html',
  styleUrl: './splash.scss',
})
export class SplashComponent implements OnInit, OnDestroy {
  protected readonly visible = signal(true);
  private timeoutId?: number;

  ngOnInit(): void {
    this.timeoutId = window.setTimeout(() => this.visible.set(false), 1200);
  }

  ngOnDestroy(): void {
    if (this.timeoutId !== undefined) {
      window.clearTimeout(this.timeoutId);
    }
  }
}
