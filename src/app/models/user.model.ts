export class User {

    constructor(
        public email: string,
        public phone: string,
        public first_name?: string,
        public last_name?: string,
        public _id?: string,
        public type?: string,
        public status?: string,
        public photo?: string | null,
        public birthdate?: string,
        public enabled?: boolean,
        public email_verified?: boolean,
        public needs_password_reset?: boolean,
        public created_at?: string,
        public created_by?: string,
        public role?: {
            _id: string,
            key: string,
            name: string,
            description: string,
            all_stores: boolean,
            pages: Array<{
                _id: string,
                name: string,
                resources: {
                    all?: string,
                    create?: boolean,
                    read?: boolean,
                    update?: boolean
                }
            }>
        },
        public apps?: string[],
        public stores?: any[],
        public onboarding?: {
            step: string
        },
        public latitude?: number,
        public longitude?: number,
        public current_duty?: string,
        public addresses?: Array<{
            _id: string,
            city: string,
            description: string,
            exactAddress: string,
            latitud: string,
            longitud: string,
            references: string
        }>
    ) {}
}
