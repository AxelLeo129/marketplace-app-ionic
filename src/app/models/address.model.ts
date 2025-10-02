/**
 * Address model class
 */
export class Address {
    
    constructor(
        public latitud: number | string,
        public longitud: number | string,
        public exactAddress: string,
        public references: string,
        public city: string,
        public description: string,
        public _id?: string
    ) {}
    
}