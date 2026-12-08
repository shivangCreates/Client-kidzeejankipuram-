import { NgOptimizedImage } from '@angular/common';
import { Component, OnDestroy, signal } from '@angular/core';

@Component({
  selector: 'app-hero-mascot',
  imports: [NgOptimizedImage],
  templateUrl: './hero-mascot.html',
  styleUrl: './hero-mascot.scss',
})
export class HeroMascotComponent implements OnDestroy {
  protected readonly jumping = signal(false);
  private jumpTimeout?: number;

  protected jump(): void {
    this.jumping.set(false);
    if (this.jumpTimeout !== undefined) {
      window.clearTimeout(this.jumpTimeout);
    }

    requestAnimationFrame(() => this.jumping.set(true));
    this.jumpTimeout = window.setTimeout(() => this.jumping.set(false), 650);
  }

  ngOnDestroy(): void {
    if (this.jumpTimeout !== undefined) {
      window.clearTimeout(this.jumpTimeout);
    }
  }
}
