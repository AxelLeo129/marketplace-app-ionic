import { Pipe, PipeTransform } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

@Pipe({
    name: 'price',
    pure: true
})
export class PricePipe implements PipeTransform {

    constructor(private currencyPipe: CurrencyPipe) { }

    /**
     * @param value El valor numérico o cadena de número a formatear
     * @param currencyCode Código ISO de la moneda (por defecto 'GTQ' para Quetzales)
     * @param display     'symbol' | 'code' | 'symbol-narrow' | boolean (por defecto 'symbol')
     * @param digitsInfo  Formato de dígitos (por defecto '1.2-2': mínimo 1 entero, 2 decimales fijos)
     * @param locale      Localización (por defecto 'es-GT')
     */
    transform(
        value: number | string,
        currencyCode: string = 'USD',
        display: 'symbol' | 'code' | 'symbol-narrow' | boolean = 'symbol',
        digitsInfo: string = '1.2-2',
        locale: string = 'es-GT'
    ): string | null {
        const amount = typeof value === 'string' ? parseFloat(value) : value;
        if (isNaN(amount)) {
            return null;
        }
        return this.currencyPipe.transform(amount, currencyCode, display, digitsInfo, locale);
    }
}
