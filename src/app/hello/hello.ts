import { Component, signal, WritableSignal } from '@angular/core';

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

  protected readonly counter: WritableSignal<number> = signal(0);

  protected increaseCounter(): void {
    this.counter.update(counter => counter + 1);
  }

  protected decreaseCounter(): void {
    this.counter.update(counter => counter - 1)
  }

  protected resetCounter(): void {
    this.counter.set(0)
  }
}
