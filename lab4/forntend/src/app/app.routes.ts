import { Routes } from '@angular/router';
import { ProductListComponent } from './features/products/product-list/product-list';
import { ProductDetailsComponent } from './features/products/product-details/product-details';
import { ProductFormComponent } from './features/products/product-form/product-form';
import { productResolver } from './core/product.resolver';

export const routes: Routes = [

    { path: '', redirectTo: 'products', pathMatch: 'full' },


    { path: 'products', component: ProductListComponent },


    { path: 'products/new', component: ProductFormComponent },


    {
        path: 'products/details/:id',
        component: ProductDetailsComponent,
        resolve: { productData: productResolver }
    },


    {
        path: 'products/edit/:id',
        component: ProductFormComponent,
        resolve: { productData: productResolver }
    }
];