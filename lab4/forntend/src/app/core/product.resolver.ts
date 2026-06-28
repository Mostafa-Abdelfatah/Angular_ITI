import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { ProductService } from './product.service';
import { Product } from './models';
import { delay } from 'rxjs';

export const productResolver: ResolveFn<Product> = (route, state) => {
    const productService = inject(ProductService);
    const id = Number(route.paramMap.get('id'));

    return productService.getProductById(id).pipe(delay(1000));
};