import { Component, OnInit, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { Strings } from 'src/app/enum/strings.enum';
import { Item } from 'src/app/interfaces/item.interface';

@Component({
  selector: 'app-item',
  templateUrl: './item.component.html',
  styleUrls: ['./item.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class ItemComponent {

  @Input() item!: Item;
  @Input() index: number = 0;
  @Input() storeId: string = '';
  currency = Strings.CURRENCY;

  constructor(private router: Router) {}

  navigateToDetails() {
    this.router.navigate(['/tabs/product-details', this.storeId, this.item._id]);
  }

}
