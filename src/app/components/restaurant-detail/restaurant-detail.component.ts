import { Component, OnInit, Input, ChangeDetectionStrategy } from '@angular/core';
import { Restaurant } from 'src/app/interfaces/restaurant.interface';

@Component({
  selector: 'app-restaurant-detail',
  templateUrl: './restaurant-detail.component.html',
  styleUrls: ['./restaurant-detail.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class RestaurantDetailComponent implements OnInit {
  @Input() data?: Restaurant;
  @Input() isLoading = false;  

  constructor() {}

  ngOnInit() {    
  }

}
