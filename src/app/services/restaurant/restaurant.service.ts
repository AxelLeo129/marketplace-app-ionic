import { Injectable } from '@angular/core';
import { ApiService } from '../api/api.service';
import { Restaurant } from 'src/app/interfaces/restaurant.interface';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { lastValueFrom } from 'rxjs';
//import { ApiPaginatedResponse, ApiResponse } from 'src/app/interfaces/api-response.interface';

@Injectable({
  providedIn: 'root'
})
export class RestaurantService {

  constructor(
    private api: ApiService,
    private http: HttpClient
  ) { } 

  async getRestaurants() {
    try {
      // const url = `${environment.serverBaseUrl}/stores`;
      // const stream = this.http.get<unknown>(url);
      // const response = await lastValueFrom(stream);      
      // const restaurants = response.result?.items || []
      // return restaurants;
    } catch(e) {
      throw(e);
    }
  }

  getRestaurantById = async (id: string) => {
    try {
      // const url = `${environment.serverBaseUrl}/stores/${id}`;
      // const stream = this.http.get<ApiResponse<Restaurant>>(url);
      // const response = await lastValueFrom(stream);
      // const restaurant = response.result;
      // return restaurant;
    } catch(e) {
      throw(e);
    }
  }

  async getNearbyRestaurants(lat: number, lng: number): Promise<any> {
    try {
      const restaurants = await this.getRestaurants();
      return restaurants;
    } catch(e) {
      throw(e);
    }
  }

  searchNearbyRestaurants(query: string, lat: number, lng: number) {

    // search restaurant by Restaurant name or menu name
    this.api.delayedResponse(500); //remove when working with real apis
    return this.api.allRestaurants.filter((restaurant: any) => {
      // const short_name = restaurant.name.toLowerCase();
      // return short_name.includes(this.query);

      const searchQuery = query;

      const distance = this.calculateDistance(
        lat,
        lng,
        restaurant?.latitude,
        restaurant?.longitude
      );
      if(distance > this.api.radius) {
        return false;
      }

      restaurant.distance = distance;

      const shortName = restaurant.name.toLowerCase();
      
      // Check if the restaurant name includes the search query
      if (shortName.includes(searchQuery)) {
        return true;
      }

      // const menu = this.api.allItems.filter((item) => item.restaurant_id == restaurant.id);

      // Check if the restaurant has any category that includes the search query
      // const itemsMatch = menu.some((item: any) =>
      //   item.name.toLowerCase().includes(searchQuery)
      // );
      // if (itemsMatch) {
      //   return true;
      // }

      // // Check if the restaurant has any category that includes the search query
      // const categoriesMatch = restaurant.categories.some((category: any) =>
      //   category.name.toLowerCase().includes(searchQuery)
      // );
      // if (categoriesMatch) {
      //   return true;
      // }

      // // Check if any cuisine of the restaurant includes the search query
      // const cuisinesMatch = restaurant.cuisines.some((cuisine: string) =>
      //   cuisine.toLowerCase().includes(searchQuery)
      // );
      // if (cuisinesMatch) {
      //   return true;
      // }

      // If no match found, exclude the restaurant from the filtered list
      return false;

    })
    //.sort((a, b) => a.distance! - b.distance!);
  }

  calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371; // Radius of the earth in km
    const dLat = this.degToRad(lat2 - lat1);
    const dLon = this.degToRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.degToRad(lat1)) * Math.cos(this.degToRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c; // Distance in km
    return distance;
  }

  degToRad(deg: number): number {
    return deg * (Math.PI / 180);
  }

}
