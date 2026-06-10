import { CartService } from './../../core/services/cart.service';
import { Product } from './../../core/models/product.interface';
import { Component, inject, input, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../core/services/products.service';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css',
})
export class DetailsComponent implements OnInit{
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly productsService = inject(ProductsService);
  private readonly cartService = inject(CartService);
  private readonly toastrService = inject(ToastrService);


  productDetails = signal<Product>({}as Product)
  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params)=> {
      this.getProductDetails(params.get('id')!)
    })
  }
  getProductDetails(id:string):void{
    this.productsService.getSpecificProduct(id).subscribe({
      next:(res)=>{
        console.log(res.data);
        this.productDetails.set(res.data)
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }
   AddToCart(id:string):void{
    if(localStorage.getItem('freshToken')){
      this.cartService.addCart(id).subscribe({
        next:(res)=>{
          console.log(res);
        this.toastrService.success(res.message, 'Fresh Cart', {progressBar:true, closeButton:true})
          this.cartService.cartCount.set(res.numOfCartItems)
        }
      })
    }
    else{
      this.toastrService.warning('Please login first', 'Fresh Cart', {progressBar:true, closeButton:true})
    }
  }
}
