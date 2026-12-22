import { Injectable } from '@angular/core';
import { Strings } from 'src/app/enum/strings.enum';
import { Cart, CartItem } from 'src/app/interfaces/cart.interface';
import { GlobalService } from '../global/global.service';
import { StorageService } from '../storage/storage.service';
import { NavController } from '@ionic/angular/lazy';
import { BehaviorSubject } from 'rxjs';
import { cloneDeep } from 'lodash';

@Injectable({
  providedIn: 'root'
})
@Injectable({ providedIn: 'root' })
export class CartService {

  private readonly cartKey = 'my_app_cart';
  private readonly storeIdKey = Strings.STORE_ID;
  private _cart = new BehaviorSubject<boolean>(false);

  get cart() {
    return this._cart.asObservable();
  }

  constructor(
    private storage: StorageService,
    private global: GlobalService,
    private navCtrl: NavController
  ) { }

  public async getItems(): Promise<CartItem[]> {
    const data = await this.storage.getStorage(this.cartKey);
    return data.value ? JSON.parse(data.value) : [];
  }

  public async getStoreId(): Promise<string> {
    const data = await this.storage.getStorage(this.storeIdKey);
    return data.value ?? '';
  }

  public async addItem(item: CartItem, storeId: string): Promise<void> {
    const sId = await this.getStoreId();
    if (sId && sId !== storeId) {
      this.alertClearCart(item, storeId);      
      this.global.hideLoader();
      return;
    }

    const items = await this.getItems();
    const itemFound = items.find(i => i.product_id === item.product_id);

    if (itemFound) {      
      const updateItem = {
        ...cloneDeep(itemFound),
        quantity: itemFound.quantity + 1
      }
      const index = items.indexOf(itemFound);
      items.splice(index, 1, updateItem);
    } else {      
      items.push({ ...item });
    }

    await this.updateCart(items, storeId);
    this.global.hideLoader();
    this.navCtrl.back();
    this.global.showToast('Producto añadido al carrito', 'success', 'bottom', 1500);
  }

  public async updateItemQuantity(id: string, quantity: number): Promise<void> {
    let items = await this.getItems();
    items = items.map(i => ({
      ...i,
      quantity: i.product_id === id ? quantity : i.quantity
    })).filter(i => i.quantity > 0);    
    await this.updateCart(items);
  }

  public async removeItem(id: string): Promise<void> {
    const items = (await this.getItems()).filter(i => i.product_id !== id);    
    await this.updateCart(items);
  }

  public async clearCart(): Promise<void> {
    this._cart.next(true);
    await this.updateCart([], '');
  }

  public async getTotalCount(): Promise<number> {
    const items = await this.getItems();
    return items.reduce((sum, i) => sum + i.quantity, 0);
  }

  public async getTotalPrice(): Promise<number> {
    const items = await this.getItems();
    return items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  }

  private async updateCart(items: CartItem[], storeId?: string): Promise<void> {
    await this.storage.setStorage(this.cartKey, JSON.stringify(items));
    if (storeId !== undefined) {
      console.log("cart updated")
      this._cart.next(true);
      await this.storage.setStorage(this.storeIdKey, storeId);
    }
  }

  public async clearCartOrder(): Promise<void> {
    await this.storage.removeStorage(Strings.CART_ORDER);
  }

  public getCartOrder() {
    return this.storage.getStorage(Strings.CART_ORDER);
  }

  public alertClearCart(item: CartItem, storeId: string): void {
    this.global.showAlert(
      '¿Desea reiniciar su carrito antes de volver a pedir en este restaurante?',
      'Artículos ya en el carrito',
      [
        { text: 'No', role: 'cancel' },
        {
          text: 'Sí',
          handler: async () => {
            await this.clearCart();
            // await this.addItem(item, storeId);
          }
        }
      ]
    );
  }
}
