import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { Restaurant } from 'src/app/interfaces/restaurant.interface';

@Component({
  selector: 'app-restaurant',
  templateUrl: './restaurant.component.html',
  styleUrls: ['./restaurant.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class RestaurantComponent {
  
  @Input() restaurant?: Restaurant;

}
