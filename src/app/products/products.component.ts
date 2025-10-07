import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import * as ProductActions from './store/product.actions';
import { Observable } from 'rxjs';
import { ProductState } from './store/product.reducer';

@Component({
  selector: 'app-products',
  template: `
    <h3>Your Task : Load the Products</h3>
    
    <button (click)="loadProducts()">Load Products</button>
    <div *ngIf="loading$ | async">Loading...</div>
    <ul>
      <li *ngFor="let product of products$ | async">{{ product }}</li>
    </ul>
  `,
})
export class ProductsComponent {
  products$: Observable<string[]>;
  loading$: Observable<boolean>;
  newProduct = '';

  constructor(private store: Store<{ products: ProductState }>) {
    this.products$ = this.store.select((state) => state.products.items);
    this.loading$ = this.store.select((state) => state.products.loading);
  }

  loadProducts = () => {
    this.store.dispatch(ProductActions.resetProducts()); // Clear old data
    this.store.dispatch(ProductActions.loadProducts()); // Then load new data
  };
}
