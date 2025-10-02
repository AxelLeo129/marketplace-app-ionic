/**
 * Opción de un complemento o extra de un producto.
 *
 * Representa una selección adicional que el cliente puede agregar al producto principal.
 *
 * @export
 * @interface Option
 */
interface Option {
    _id: string;
    name: string;
    price: number;
    quantity: number;
    total_price: number;
}

/**
 * Acompañamiento o guarnición disponible para un producto.
 *
 * Un side puede ser obligatorio o opcional y contiene varias opciones.
 *
 * @export
 * @interface Side
 */
interface Side {
    _id: string;
    name: string;
    description: string;
    required: boolean;
    options: Option[];
    quantity?: number;
}

/**
 * Elemento del carrito de compras.
 *
 * Contiene datos del producto principal, precios, cantidad y sides.
 *
 * @export
 * @interface Cart
 */
export interface Cart {
    _id: string;
    name: string;
    description: string;
    price: number;
    has_offer: boolean;
    sale_price: number;
    thumnail: string;
    quantity: number;
    total_price: number;
    sides: Side[];
}

interface CartOption {
    _id: string;
    quantity: number;
    name: string;
    price: number;
}

export interface CartSide {
    side_id: string;
    name: string;
    options: CartOption[];
    limit: number;
    required: boolean;
}

export interface CartItem {
    product_id: string;
    name: string;
    price: number;
    quantity: number;
    sides?: CartSide[];
}

export interface TemporalCart {
    cart: CartItem[];
    coupon_code: string;
    address: string;
    store: string;
    order_type: string;
}