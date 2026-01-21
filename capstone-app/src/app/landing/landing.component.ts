import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css']
})
export class LandingComponent implements OnInit, OnDestroy {

  slides = [
    '/images/angeles_city.jpg',
    '/images/acdrrmo-hotline.png',
    '/images/angeles_city_logo.png' // Added a 3rd image since you mentioned 3 earlier
  ];

  currentIndex = 0;
  private intervalId: any;

  // Inject PLATFORM_ID to check if we are in the browser or on the server
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit() {
    // Only run the timer if we are in the browser
    if (isPlatformBrowser(this.platformId)) {
      this.startCarousel();
    }
  }

  startCarousel() {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 2000);
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.slides.length;
  }

  ngOnDestroy() {
    // Clean up the timer to prevent memory leaks
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}