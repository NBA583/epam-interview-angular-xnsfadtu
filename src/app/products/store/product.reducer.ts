import { createReducer, on } from '@ngrx/store';
import * as ProductActions from './product.actions';

export interface ProductState {
  items: string[];
  loading: boolean;
}

export const initialState: ProductState = {
  items: [],
  loading: false,
};

export const productReducer = createReducer(
  initialState,

  on(ProductActions.loadProducts, (state) => ({ ...state, loading: true })),

  on(ProductActions.loadProductsSuccess, (state, { products }) => ({
    ...state,
    items: products,
    loading: false,
  })),

  on(ProductActions.resetProducts, (state) => ({
    ...state,
    items: [],
    loading: false,
  }))
);
