import { Component, OnInit, ChangeDetectionStrategy } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { NavController } from "@ionic/angular/lazy";
import { CartItem, CartSide } from "src/app/interfaces/cart.interface";
import { Product, Side } from "src/app/interfaces/product.interface";
import { CartService } from "src/app/services/cart/cart.service";
import { GeneralService } from "src/app/services/general.service";
import { GlobalService } from "src/app/services/global/global.service";

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.page.html',
  styleUrls: ['./product-details.page.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class ProductDetailsPage implements OnInit {

  public product = {} as Product;
  public isLoading: boolean = true;
  private id: string = "";
  private storeId: string = "";
  public productCart = {} as CartItem;
  public totalPrice: number = 0;
  public optionTotal: number = 0;
  disableOptionsBtn = false;

  /**
   * Crea una instancia de ProductDetailsPage.
   *
   * @param {GeneralService} generalService Servicio para realizar peticiones HTTP genéricas.
   * @param {ActivatedRoute} route Servicio para acceder a parámetros de la ruta activa.
   * @param {NavController} navCrtl Controlador de navegación para retroceder o redirigir.
   */
  constructor(
    private generalService: GeneralService,
    private route: ActivatedRoute,
    private navCrtl: NavController,
    private cartService: CartService,
    private globalService: GlobalService,
    private router: Router
  ) { }

  /**
   * Método del ciclo de vida Angular que se ejecuta al inicializar el componente.
   * Obtiene el parámetro 'productId' de la ruta; si no existe, navega hacia atrás.
   * Si existe, asigna el ID y solicita los detalles del producto.
   *
   * @returns {void}
   */
  async ngOnInit() {
    const id = this.route.snapshot.paramMap.get('productId');
    const storeId = this.route.snapshot.paramMap.get('storeId');
    if (!id || !storeId) {
      this.navCrtl.back();
      return;
    }
    this.id = id;
    this.storeId = storeId;
    await this.getProductDetails();
  }

  addToCart(): void {
    this.globalService.showLoader();
    this.cartService.addItem(this.productCart, this.storeId);

  }

  /**
   * Solicita al servicio los detalles del producto según el `id` almacenado.
   * Actualiza la propiedad `product` con la respuesta y desactiva el indicador de carga.
   *
   * @returns {void}
   */
  async getProductDetails(): Promise<void> {
    const response = await this.generalService.get<{ result: Product }>(`/products/${this.id}`);
    this.product = {
      ...response.result,
      sides: (response.result.sides || []).sort((a, b) => {
        if (a.required === b.required) return 0;
        return a.required ? -1 : 1;
      })
    };
    this.totalPrice = this.product.price;
    this.productCart = {
      product_id: this.product._id,
      name: this.product.name,
      price: this.product.price,
      quantity: 1,
      sides: (this.product?.sides || [])
        .map((side: Side) => ({
          side_id: side._id,
          name: side.name,
          limit: side.limit,
          required: side.required,
          options: side.options.map(option => ({ ...option, quantity: 0 }))
        }))
    }
    this.isLoading = false;
  }

  /**
   * Incrementa la cantidad de una opción específica en un side del carrito.
   * Si el side no existe, lo crea; si la opción no existe, la añade con cantidad 1.
   *
   * @param {string} side_id Identificador del side al que se le añadirá la opción.
   * @param {string} option_id Identificador de la opción a añadir.
   * @returns {void}
   */
  incrementProductQuantity(): void {
    // Incrementa la cantidad del producto en el carrito
    this.productCart.quantity++;
    this.totalPrice = this.productCart.quantity * this.product.price;
  }

  /**
   * Decrementa la cantidad del producto en el carrito.
   * Si la cantidad ya es 0, no hace nada.
   * @return {void}
   */
  decrementProductQuantity(): void {
    // Decrementa la cantidad del producto en el carrito, asegurando que no baje de 0
    this.productCart.quantity = Math.max(this.productCart.quantity - 1, 1);
    this.totalPrice = this.productCart.quantity * this.product.price;
  }

  /**
   * Decrementa la cantidad de una opción específica en un side del carrito del producto.
   * Si la cantidad ya es 0, no hace nada.
   * @param {string} side_id Identificador del side al que pertenece la opción.
   * @param {string} option_id Identificador de la opción a decrementar.
   * @return {void}
   * @description
   * Este método busca el side en el carrito del producto y luego la opción dentro de ese side.
   * Si encuentra la opción, decrementa su cantidad en 1, asegurándose de no bajar de 0.
   * Si el side o la opción no existen en el carrito, no realiza ninguna acción.
   */
  decrementOption(side_id: string, option_id: string): void {
    // Aseguramos que exista el array de sides en el carrito
    this.productCart.sides = this.productCart.sides ?? [];

    // Obtenemos el side en el carrito; si no existe, no hay nada que decrementar
    const cartSide = this.productCart.sides.find(s => s.side_id === side_id);
    if (!cartSide) return;

    // Buscamos la opción en el carrito; si no existe, tampoco hay nada que hacer
    const cartOption = cartSide.options.find(o => o._id === option_id);
    if (!cartOption) return;

    // Decrementamos la cantidad (sin bajar de 0)
    cartOption.quantity = Math.max(cartOption.quantity - 1, 0);
    this.productCart.sides.forEach(side => {
      this.optionTotal = side.options.reduce((total, option) => total + (option.price * option.quantity), 0);
    });
  }


  /**
   * Añade un side y una opción al carrito del producto.
   * Si el side ya existe, incrementa la cantidad de la opción.
   * Si no existe, lo crea y añade la opción con cantidad 1.
   *
   * @param {string} side_id Identificador del side a añadir.
   * @param {string} option_id Identificador de la opción a añadir.
   * @returns {void}
   */
  addOption(side_id: string, option_id: string): void {
    // Aseguramos que exista el array de sides en el carrito
    this.productCart.sides = this.productCart.sides ?? [];

    // Buscamos los datos originales del side y la opción
    const sourceSide = this.product.sides.find(s => s._id === side_id);

    const sourceOption = sourceSide?.options.find(o => o._id === option_id);
    if (!sourceSide || !sourceOption) return;


    // Obtenemos o creamos el side en el carrito
    let cartSide = this.productCart.sides.find(s => s.side_id === side_id);
    console.log(cartSide)
    if (!cartSide) {
      cartSide = {
        side_id,
        name: sourceSide.name,
        options: [],
        limit: sourceSide.limit,
        required: sourceSide.required
      };
      console.log(cartSide)
      this.productCart.sides.push(cartSide);
      console.log(this.productCart.sides)
    }
    // const disableOptions = this.disableOptions(cartSide);
    // if(!disableOptions) return

    // Obtenemos o añadimos la opción en el carrito
    const cartOption = cartSide.options.find(o => o._id === option_id);
    console.log(cartOption)
    if (cartOption) {
      cartOption.quantity++;
    } else {
      cartSide.options.push({ ...sourceOption, quantity: 1 });
    }
    this.optionTotal = this.productCart.sides.reduce((totalSides, side) => {
      return totalSides + side.options.reduce((totalOptions, option) => {
        return totalOptions + (option.price * option.quantity);
      }, 0);
    }, 0);
    // if(!this.disableOptions(cartSide)) {
    //   this.disableOptionsBtn = true;
    // }
  }

  disableOptions = (side: Side) => {
    let disable = false;
    const cartSide = (this.productCart.sides || []).find(s => s.side_id === side._id);
    if (!cartSide) {
      return disable;
    }
    const optionsAdded = cartSide.options.filter(o => o.quantity > 0);
    const quantitySum = cartSide.options.reduce((acc, o) => acc + o.quantity , 0);
    if (optionsAdded.length >= cartSide.limit || quantitySum >= cartSide.limit) {
      disable = true
    }
    return disable;
  }

  disableProduct = () => {
    let disable = false;
    const requiredSides = (this.productCart.sides || [])?.filter(s => s.required);
    if (!requiredSides.every(s => s.options.some(o => o.quantity > 0))) {
      disable = true;
    }
    return disable;
  }

  goToCart = () => {
    this.router.navigate(['/tabs/cart']);
  }
}