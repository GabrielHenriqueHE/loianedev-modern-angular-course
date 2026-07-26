import { Component, input, InputSignal } from '@angular/core';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Product } from '../product';

@Component({
  selector: 'app-product-card',
  imports: [MatButtonModule, MatCardModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
  public readonly product: InputSignal<Product> = input.required<Product>();
  public readonly addButtonLabel: InputSignal<string | undefined> = input<string | undefined>(
    'Add to cart',
  );
}
