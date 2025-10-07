import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class ProductService {
  getProducts() {
    // simulate network latency
    return of(['Laptop', 'Phone', 'Tablet']).pipe(delay(0));
  }
}
