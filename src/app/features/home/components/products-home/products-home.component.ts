import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductsService } from '../../../../core/services/products.service';
import { Product } from '../../../../core/models/product.interface';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from "@angular/router";
import { CartService } from '../../../../core/services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { CardComponent } from '../../../../shared/ui/card/card.component';

@Component({
  selector: 'app-products-home',
  imports: [ CardComponent],
  templateUrl: './products-home.component.html',
  styleUrl: './products-home.component.css',
})
export class ProductsHomeComponent implements OnInit {
  private readonly productsService = inject(ProductsService);

  productList = signal<Product[]>([])
  ngOnInit(): void {
    this.getProductsData();
  }
  getProductsData():void{
    this.productsService.getAllProducts().subscribe({
      next:(res)=>{
          console.log(res);
          this.productList.set(res.data)
        },
        error:(err)=>{
          console.log(err);

        }
    })
  }

}
