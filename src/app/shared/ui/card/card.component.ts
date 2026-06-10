import { Product } from './../../../core/models/product.interface';
import { Component, inject, input } from '@angular/core';
import { RouterLink } from "@angular/router";
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../core/services/cart.service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-card',
  imports: [CurrencyPipe,RouterLink],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {
  private readonly cartService = inject(CartService);
  private readonly toastrService = inject(ToastrService);
  product = input.required<Product>();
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
