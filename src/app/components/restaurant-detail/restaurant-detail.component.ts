import { Component, OnInit, Input } from '@angular/core';
import { Restaurant } from 'src/app/interfaces/restaurant.interface';

@Component({
  selector: 'app-restaurant-detail',
  templateUrl: './restaurant-detail.component.html',
  styleUrls: ['./restaurant-detail.component.scss'],
  standalone: false,
})
export class RestaurantDetailComponent implements OnInit {
  @Input() data?: Restaurant;
  @Input() isLoading = false;  

  constructor() {}

  ngOnInit() {    
  }

}
