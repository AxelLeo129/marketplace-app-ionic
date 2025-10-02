import { Catalog } from "./catalog.interface";
import { Category } from "./category.interface";

interface Location {
    type: string;
    coordinates: string[];
}

/**
 * Representa un restaurante con sus datos principales, configuración y estados.
 * @interface Restaurant
 */
export interface Restaurant {
    _id: string;
    name: string;
    categories: Category[],
    catalogs: Catalog[];
    enabled: boolean;
    created_at: string;
    created_by: string;
    _deleted: boolean;
    average_price_per_person: number;
    delivery_time_minutes: number;
    rating: number;
    updated_at: string;
    updated_by: string;
    image_url: string;
    location: Location;
    address: string;
    description: string;
}