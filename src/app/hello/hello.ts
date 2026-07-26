import { Component } from '@angular/core';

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
    console.log("Button clicked");
  }

  protected toggle(): void {
    this.isDisabled = !this.isDisabled;
  }
}
