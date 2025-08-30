import { Component, ChangeDetectionStrategy, signal } from '@angular/core';

export class AppComponent {
  result = signal(null);
  flipping = signal(false);

  flipCoin() {
    if (this.flipping()) {
      return;
    }

    this.flipping.set(true);
    this.result.set(null); // Reset result to show the placeholder '?' coin and trigger animation

    // This duration should match the animation in index.html
    setTimeout(() => {
      // Use the Web Crypto API for a more robust random number.
      const randomBuffer = new Uint8Array(1);
      window.crypto.getRandomValues(randomBuffer);
      const randomResult = randomBuffer[0] < 128 ? 'heads' : 'tails';
      
      this.result.set(randomResult);
      this.flipping.set(false);
    }, 2000); 
  }
}

// Manually apply the component decorator.
// This is what the TypeScript compiler does behind the scenes.
// The Component function from @angular/core returns a decorator function,
// which we then immediately call with our class to attach the metadata.
Component({
  selector: 'app-root',
  standalone: true,
  template: `<main class="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white font-sans p-4">
  <div class="text-center">
    <h1 class="text-5xl md:text-6xl font-extrabold mb-4 text-yellow-400">Coin Flip</h1>
    <p class="text-lg md:text-xl text-gray-400 mb-8">Click the button to find your luck!</p>
  </div>

  <div class="perspective w-48 h-48 md:w-56 md:h-56 mb-8">
    <div 
      class="relative w-full h-full transition-transform duration-1000"
      [class.animate-flip]="flipping()">
      
      @if (result() === 'heads') {
        <!-- Heads Coin -->
        <div class="w-full h-full">
          <svg class="w-full h-full" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="grad1" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                <stop offset="0%" style="stop-color:rgb(255,255,150);stop-opacity:1" />
                <stop offset="100%" style="stop-color:rgb(255,215,0);stop-opacity:1" />
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="48" fill="url(#grad1)" stroke="#DAA520" stroke-width="4"/>
            <text x="50" y="68" font-size="50" font-family="serif" font-weight="bold" text-anchor="middle" fill="#B8860B">H</text>
          </svg>
        </div>
      } @else if (result() === 'tails') {
        <!-- Tails Coin -->
        <div class="w-full h-full">
          <svg class="w-full h-full" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="grad2" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                <stop offset="0%" style="stop-color:rgb(240,240,240);stop-opacity:1" />
                <stop offset="100%" style="stop-color:rgb(192,192,192);stop-opacity:1" />
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="48" fill="url(#grad2)" stroke="#A9A9A9" stroke-width="4"/>
            <text x="50" y="68" font-size="50" font-family="serif" font-weight="bold" text-anchor="middle" fill="#696969">T</text>
          </svg>
        </div>
      } @else {
        <!-- Initial/Flipping State Coin -->
        <div class="w-full h-full">
          <svg class="w-full h-full" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
             <defs>
              <radialGradient id="grad3" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                <stop offset="0%" style="stop-color:rgb(222,184,135);stop-opacity:1" />
                <stop offset="100%" style="stop-color:rgb(205,127,50);stop-opacity:1" />
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="48" fill="url(#grad3)" stroke="#A0522D" stroke-width="4"/>
            <text x="50" y="70" font-size="60" font-family="sans-serif" font-weight="bold" text-anchor="middle" fill="#8B4513">?</text>
          </svg>
        </div>
      }
    </div>
  </div>

  <div class="h-10 text-center">
    @if (!flipping() && result()) {
      <p class="text-3xl font-semibold animate-pulse text-gray-100">
        It's {{ result() === 'heads' ? 'Heads' : 'Tails' }}!
      </p>
    }
  </div>

  <button 
    (click)="flipCoin()" 
    [disabled]="flipping()"
    class="mt-8 px-10 py-4 bg-yellow-500 text-gray-900 font-bold rounded-lg text-xl shadow-lg transform hover:scale-105 transition-all duration-200 disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed disabled:scale-100">
    {{ flipping() ? 'Flipping...' : 'Flip Coin' }}
  </button>
</main>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})(AppComponent);
