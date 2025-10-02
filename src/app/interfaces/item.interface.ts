export interface Item {
    _id: string;        
    thumbnail: string;
    name: string;    
    price: number;
    sale_price?: number            
    quantity?: number;
    enabled: boolean;
    has_offer: boolean;
    is_new: boolean;
    category_id: any;
    description: string;
}