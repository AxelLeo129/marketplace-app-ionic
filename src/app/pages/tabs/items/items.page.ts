import { Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { IonModal } from '@ionic/angular/lazy';
import { ActivatedRoute, Router } from '@angular/router';
import { NavController } from '@ionic/angular/lazy';
import { Subscription } from 'rxjs';
import { GlobalService } from 'src/app/services/global/global.service';
import { Restaurant } from 'src/app/interfaces/restaurant.interface';
import { Item } from 'src/app/interfaces/item.interface';
import { Category } from 'src/app/interfaces/category.interface';
import { Strings } from 'src/app/enum/strings.enum';
import { GeneralService } from 'src/app/services/general.service';
import { CartService } from 'src/app/services/cart/cart.service';

@Component({
  selector: 'app-items',
  templateUrl: './items.page.html',
  styleUrls: ['./items.page.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class ItemsPage implements OnInit, OnDestroy {

  @ViewChild('item_search_modal') searchModal!: IonModal;
  @ViewChild('searchItemInput') sInput: any;

  model = {
    icon: 'fast-food-outline',
    title: 'No hay platos disponibles',
    noSpace: true,
  };
  searchModel = {
    icon: 'fast-food-outline',
    title: 'No se encontraron resultados',
    noSpace: true,
  };

  currency = Strings.CURRENCY;
  id: any;
  data = {} as (Restaurant | undefined);
  items: Item[] = [];
  isLoading: boolean = false;
  categories: Category[] = [];
  allItems: Item[] = [];
  cartSub!: Subscription;
  itemSearch = false;
  query!: string | null;
  searchItems: Item[] = [];
  cartData = {} as { totalItem: number, totalPrice: number };

  private perPageCategories: number = 10;
  private pageCategories: number = 1;
  private moreCategories: boolean = true;

  public loadingCategories: boolean = true;
  public isNew: boolean = false;
  public hasOffer: boolean = false;


  constructor(
    private navCtrl: NavController,
    private route: ActivatedRoute,
    private global: GlobalService,
    private generalService: GeneralService,
    private router: Router,
    private cartService: CartService
  ) { }

  async ngOnInit() {
    const id = this.route.snapshot.paramMap.get('restaurantId');

    if (!id) {
      this.navCtrl.back();
      return;
    }

    this.id = id;
    await this.getItems();

    this.cartSub = this.cartService.cart.subscribe(async value => {
      if (value) {
        await this.refreshCarData();
      }
    });

    this.refreshCarData();
  }

  refreshCarData = async () => {
    this.cartData = {
      totalItem: await this.cartService.getTotalCount(),
      totalPrice: await this.cartService.getTotalPrice()
    }
  }

  async getItems() {
    try {
      this.isLoading = true;
      const storeResponse: any = await this.generalService.get(`/stores/${this.id}`);
      this.data = storeResponse.result;
      await this.getCategories(true);
      this.isLoading = false;
    } catch (e) {
      console.log(e);
      this.isLoading = false;
      this.global.errorToast();
    }
  }

  async getCategories(reset: boolean = false): Promise<void> {
    if (reset) {
      this.pageCategories = 1;
      this.categories = [];
      this.allItems = [];
      this.items = [];
      this.moreCategories = true;
    }

    this.loadingCategories = true;
    const res = await this.generalService.get<{ result: { items: Category[] } }>(`/store-categories/catalogs/${this.id}?page=${this.pageCategories}&per_page=${this.perPageCategories}&is_new=${this.isNew}&has_offer=${this.hasOffer}`);
    this.categories = res.result.items;
    this.categories.forEach((category: Category) => {
      this.allItems.push(...category.products.map(p => ({ ...p, category_id: category._id })));
    });
    this.items = [...this.allItems];
    if (this.items.length < this.perPageCategories) this.moreCategories = false;
  }

  loadMoreCategories(event: any) {
    if (!this.moreCategories) {
      event.target.complete();
      event.target.disabled = true;
      return;
    }
    this.pageCategories++;
    this.getCategories();
    event.target.complete();
  }

  checkItemCategory(id: string) {
    const item = this.items.find((x) => x.category_id == id);
    if (item) return true;
    return false;
  }

  filterOffer() {
    this.getCategories(true);
  }

  filterNew() {
    this.getCategories(true);
  }

  openSearchKeyboard() {
    setTimeout(() => {
      this.sInput.setFocus();
    }, 500);
  }

  closeSearchModal(event: any) {
    this.searchItems = [];
    this.query = '';
    this.itemSearch = false;
    this.searchModal.dismiss();
  }

  async onSearchChange(event: any) {
    this.query = event.detail.value.toLowerCase();
    this.querySearch();
  }

  async querySearch() {
    this.searchItems = [];
    if (this.query?.length! > 0) {
      this.searchItems = await this.items.filter((item: any) =>
        item.name.toLowerCase().includes(this.query)
      );
    }
  }

  ngOnDestroy() {
    if (this.cartSub) this.cartSub.unsubscribe();
  }

  viewCart = () => {
    this.router.navigate(['/tabs/cart']);
  }
}