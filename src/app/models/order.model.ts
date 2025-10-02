import { Cart } from "../interfaces/cart.interface";
import { Customer } from "../interfaces/customer";
import { Restaurant } from "../interfaces/restaurant.interface";
import { Address } from "./address.model";

/**
 * Modelo que representa una orden de compra realizada por un cliente.
 *
 * Contiene información detallada sobre los artículos del carrito, costos,
 * estado de la orden, direcciones y datos asociados al cliente y la tienda.
 *
 * @export
 * @class Order
 */
export class Order {

    /**
     * Crea una nueva instancia de Order.
     *
     * @param {string} _id Identificador único de la orden.
     * @param {number} order_number Número secuencial asignado a la orden.
     * @param {string} user_id Identificador del usuario que realizó la orden.
     * @param {Cart[]} cart Lista de artículos y cantidades solicitadas.
     * @param {number} subtotal Suma de precios de los artículos sin descuentos ni impuestos.
     * @param {number} discount Monto descontado aplicado a la orden.
     * @param {number} tax Impuestos calculados sobre el subtotal menos descuentos.
     * @param {number} shipping_cost Costo de envío aplicado a la orden.
     * @param {number} total Total final a pagar (subtotal - discount + tax + shipping_cost).
     * @param {string} status Estado actual de la orden (p.ej., "pending", "accepted", "completed").
     * @param {string} created_at Fecha y hora de creación de la orden en formato ISO.
     * @param {Customer} customer Datos del cliente que realizó la orden (nombre, contacto, etc.).
     * @param {Address} address Dirección de entrega asociada a la orden.
     * @param {Restaurant} store Información de la tienda o restaurante que procesa la orden.
     * @param {string} updated_at Fecha y hora de la última actualización de la orden en formato ISO.
     */
    constructor(
        public _id: string,
        public order_number: number,
        public user_id: string,
        public cart: Cart[],
        public subtotal: number,
        public discount: number,
        public tax: number,
        public shipping_cost: number,
        public total: number,
        public status: string,
        public created_at: string,
        public customer: Customer,
        public address: Address,
        public store: Restaurant,
        public updated_at: string,
        public order_type: string,
        public rated?: boolean,
    ) {}
}