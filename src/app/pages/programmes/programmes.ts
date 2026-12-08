import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { siteContent } from '../../data/site-content';
import { whyKidzeeContent } from '../../data/why-kidzee.content';
import { PageBannerComponent } from '../../shared/page-banner/page-banner';
import { ScrollRevealDirective } from '../../shared/scroll-reveal.directive';
import { SectionTitleComponent } from '../../shared/section-title/section-title';
import { WaveDividerComponent } from '../../shared/wave-divider/wave-divider';

@Component({
  selector: 'app-programmes-page',
  imports: [NgOptimizedImage, RouterLink, PageBannerComponent, ScrollRevealDirective, SectionTitleComponent, WaveDividerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './programmes.html',
  styleUrl: './programmes.scss',
})
export class ProgrammesPageComponent {
  protected readonly content = siteContent;
  protected readonly learningContent = whyKidzeeContent.programmes;
  protected readonly curriculumContent = whyKidzeeContent.curriculum;
}
