import { RouterModule, Routes } from '@angular/router';
import { ProductDetailsPage } from './product-details.page';
import { NgModule } from '@angular/core';

const routes: Routes = [
    {
        path: '',
        component: ProductDetailsPage
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class ProductDetailsPageRoutingModule { }