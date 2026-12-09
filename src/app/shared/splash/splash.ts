import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, inject } from '@angular/core';

@Component({
  selector: 'app-splash',
  templateUrl: './splash.html',
  styleUrl: './splash.scss',
})
export class SplashComponent implements OnInit, OnDestroy {
  protected readonly visible = signal(true);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private timeoutId?: number;

  ngOnInit(): void {
    if (!this.isBrowser) {
      return;
    }

    this.timeoutId = window.setTimeout(() => this.visible.set(false), 1200);
  }

  ngOnDestroy(): void {
    if (this.timeoutId !== undefined) {
      window.clearTimeout(this.timeoutId);
    }
  }
}
