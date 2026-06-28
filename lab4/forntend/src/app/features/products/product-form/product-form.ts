import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
// LAB 4: Import Reactive Form modules instead of FormsModule
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { ProductService } from '../../../core/product.service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductFormComponent implements OnInit {
  productForm!: FormGroup;
  isEditMode = false;
  productId: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
  ) {}

  ngOnInit() {

    this.productForm = new FormGroup({
      name: new FormControl('', Validators.required),
      price: new FormControl(0, [Validators.required, Validators.min(1)]),
      description: new FormControl('', Validators.required),
    });


    this.route.data.subscribe((data) => {
      if (data['productData']) {
        this.isEditMode = true;
        this.productId = data['productData'].id;


        this.productForm.patchValue({
          name: data['productData'].name,
          price: data['productData'].price,
          description: data['productData'].description,
        });
      }
    });
  }

  onSubmit() {

    if (this.productForm.invalid) return;


    const finalProductData = { id: this.productId, ...this.productForm.value };

    if (this.isEditMode) {
      this.productService.updateProduct(this.productId, finalProductData).subscribe(() => {
        this.router.navigate(['/products']);
      });
    } else {
      this.productService.addProduct(finalProductData).subscribe(() => {
        this.router.navigate(['/products']);
      });
    }
  }
}
