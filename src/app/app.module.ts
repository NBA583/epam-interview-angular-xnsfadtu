import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { HelloComponent } from './hello.component';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';

import { AppComponent } from './app.component';
import { ProductsModule } from './products/products.module';
@NgModule({
  imports: [
    BrowserModule,
    FormsModule,
    ProductsModule,
    StoreModule.forRoot({}), // root store (empty because feature uses forFeature)
    EffectsModule.forRoot([]), // root effects
    StoreDevtoolsModule.instrument({ maxAge: 25 }),
  ],
  declarations: [AppComponent, HelloComponent],
  bootstrap: [AppComponent],
})
export class AppModule {}
