/**
 * Representa la disponibilidad de un catálogo en un día específico.
 * @interface Availability
 */
interface Availability {
    day: string;
    start: number;
    end: number;
}

/**
 * Representa un catálogo de productos con su disponibilidad.
 * @interface Catalog
 */
export interface Catalog {
    _id: string;
    name: string;
    products: string[];
    availability: Availability[];
}