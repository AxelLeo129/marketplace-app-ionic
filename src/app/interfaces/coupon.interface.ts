export interface Coupon {
    code: string;
    crated_at: string;
    enabled: boolean;
    end_date: string;
    max_discount: number;
    max_uses: number;
    min_order_value: number;
    multiple_uses_per_user: boolean;
    scope: string;
    start_date: string;
    type: string;
    updated_at: string;
    value: number
    _deleted: boolean;
    _id: string;
}