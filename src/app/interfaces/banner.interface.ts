/**
 * Representa un banner promocional asociado a una tienda.
 * @interface Banner
 */
export interface Banner {
    _id: string;
    name: string;
    description: string;
    store_id: string;
    thumbnail_url: string;
    created_at: string;
    created_by: string;
    enabled: boolean;
    _deleted: boolean;
}