import { Item } from "./item.interface";

/**
 * Representa una categoría de productos.
 * @interface Category
 */
export interface Category {
    _id: string;
    name: string;
    products: Item[];
}