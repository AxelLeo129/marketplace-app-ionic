import { Address } from "../models/address.model";

export const isAddress = (obj: any): obj is Address => {
  return (
    obj &&
    typeof obj === 'object' &&
    (typeof obj.latitud === 'number' || typeof obj.latitud === 'string') &&
    (typeof obj.longitud === 'number' || typeof obj.longitud === 'string')  &&
    typeof obj.exactAddress === 'string' &&
    typeof obj.references === 'string' &&
    typeof obj.city === 'string' &&
    typeof obj.description === 'string'
  );
}
