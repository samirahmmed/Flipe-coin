import { Component, ChangeDetectionStrategy, signal } from '@angular/core';

type CoinSide = 'heads' | 'tails';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  result = signal<CoinSide | null>(null);
  flipping = signal<boolean>(false);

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
      const randomResult: CoinSide = randomBuffer[0] < 128 ? 'heads' : 'tails';
      
      this.result.set(randomResult);
      this.flipping.set(false);
    }, 2000); 
  }
}