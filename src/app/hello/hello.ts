import { Component, computed, effect, EffectRef, Signal, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-hello',
  imports: [],
  templateUrl: './hello.html',
  styleUrl: './hello.scss',
})
export class Hello {
  protected readonly title: string = 'Welcome to Modern Angular';

  protected isDisabled: boolean = true;

  protected onClick(): void {
    console.log('Button clicked');
  }

  protected toggle(): void {
    this.isDisabled = !this.isDisabled;
  }

  protected readonly count: WritableSignal<number> = signal(0);

  protected readonly doubleCount: Signal<number> = computed(() => this.count() * 2);

  protected increaseCounter(): void {
    this.count.update((count): number => count + 1);
  }

  protected decreaseCounter(): void {
    this.count.update((count): number => count - 1);
  }

  protected resetCounter(): void {
    this.count.set(0);
  }

  private readonly countLogger: EffectRef = effect((): void => {
    console.log("Count changed: " + this.count());
  });
}
