// src/app/shared/shared.module.ts
import { NgModule } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { PricePipe } from './price.pipe';

@NgModule({
  imports: [CommonModule, PricePipe],
  exports: [PricePipe],
  providers: [CurrencyPipe]
})
export class PipesModule {}
