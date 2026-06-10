import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { CartService } from '../../core/services/cart.service';
import { Cart } from './model/cart.interface';
import { RouterLink } from "@angular/router";
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent implements OnInit{
  private readonly cartService = inject (CartService);
  private readonly pLATFORM_ID = inject (PLATFORM_ID);

cartData = signal<Cart>({} as Cart)

ngOnInit(): void {
  if(isPlatformBrowser(this.pLATFORM_ID)){
    this.cartDetails();
  }
}

cartDetails():void{
  this.cartService.GetLoggedUserCart().subscribe({
    next:(res)=>{
      console.log(res.data);
      this.cartData.set(res.data)
    }
  })
}
deleteProduct(id:string):void{
  this.cartService.removeProductItem(id).subscribe({
    next:(res)=>{
      console.log(res);
      this.cartData.set(res.data)
      this.cartService.cartCount.set(res.numOfCartItems)
    }
  })
}
updateProduct(id:string, count:number):void{
  this.cartService.updateCartCount(id, count).subscribe({
    next:(res)=>{
      console.log(res);
      this.cartData.set(res.data)
    }
  })
}
clearCartItem():void{
  this.cartService.clearCart().subscribe({
    next:(res)=>{
      console.log(res);
      this.cartData.set(res.data)
      this.cartService.cartCount.set(res.numOfCartItems)
    }
  })
}
}
