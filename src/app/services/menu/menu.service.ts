import { Injectable } from '@angular/core';
import { ApiService } from '../api/api.service';
import { Item } from 'src/app/interfaces/item.interface';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  constructor(
    private api: ApiService
  ) { }

  async getRestaurantMenu(uid: string) {
    try {
      await this.api.delayedResponse(500); //remove when working with real apis
      // const items: Item[] = this.api.allItems.filter((item) => item.restaurant_id == uid);
      // return items;
    } catch(e) {
      throw(e);
    }
  }
}
