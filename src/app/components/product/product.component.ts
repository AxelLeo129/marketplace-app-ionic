import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from "@angular/core";
import { Strings } from "src/app/enum/strings.enum";
import { Product } from "src/app/interfaces/product.interface";

/**
 * Componente que muestra un producto y permite ajustar su cantidad.
 * Emite eventos cuando la cantidad se incrementa o decrementa.
 * @export
 */
@Component({
    selector: 'app-product',
    templateUrl: './product.component.html',
    styleUrls: ['./product.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false,
})
export class ProductComponent {

    @Input() product?: Product;
    @Input() index: number = 0;
    @Output() add: EventEmitter<Product> = new EventEmitter();
    @Output() minus: EventEmitter<Product> = new EventEmitter();
    currency = Strings.CURRENCY;

    /**
     * Aumenta la cantidad del producto y emite el evento `add`.
     * @returns {void}
     */
    quantityPlus() {
        this.add.emit(this.product);
    }

    /**
     * Disminuye la cantidad del producto y emite el evento `minus`.
     * @returns {void}
     */
    quantityMinus() {
        this.minus.emit(this.product);
    }

}