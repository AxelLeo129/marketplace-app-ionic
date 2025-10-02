/**
 * Representa una opción adicional que puede agregarse a un producto.
 * @interface Option
 */
interface Option {
    _id: string;
    name: string;
    price: number;
}

/**
 * Representa un conjunto de opciones (acompañamientos) para un producto.
 * @interface Side
 */
export interface Side {
    _id: string;
    name: string;
    description: string;
    required: boolean;
    limit: number;
    options: Option[];
}

/**
 * Representa un producto del catálogo con sus detalles, estado y relaciones.
 * @interface Product
 */
export interface Product {
    _id: string;
    name: string;
    description: string;
    price: number;
    has_offer: boolean;
    sale_price: string;
    is_new: boolean;
    thumbnail: string;
    sides: Side[],
    created_at: string;
    created_by: string;
    enabled: boolean;
    _deleted: boolean;
    updated_at: string;
    updated_by: string;
}