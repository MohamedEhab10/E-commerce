import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { Router } from "@angular/router";

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css',
})
export class CheckoutComponent implements OnInit{
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly cartService = inject(CartService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  checkOut:FormGroup = this.fb.group({
    shippingAddress: this.fb.group({
      details: ["", Validators.required],
      phone: ["", Validators.required],
      city: ["", Validators.required]
    })
  })

  cartId = signal<string>("")
  flag = signal<string>("cash")
  ngOnInit(): void {
    this.getCartId();
  }

  getCartId():void{
    this.activatedRoute.paramMap.subscribe((params)=>{
      params.get('id')
      this.cartId.set(params.get('id')!);
    })
  }
  changeFlag(el:HTMLInputElement):void{
    this.flag.set(el.value)
  }
  submitForm():void{
    if(this.checkOut.valid){
      console.log(this.checkOut.value);
      if (this.flag() === "cash") {
        console.log("cash");
        this.cartService.createCashOrder(this.cartId(), this.checkOut.value).subscribe({
          next:(res)=>{
            console.log(res);
            if(res.status === "success"){
              this.router.navigate(['/allorders'])
            }
          }
        })

      }
      else{
        console.log("visa");
        this.cartService.createVisaOrder(this.cartId(), this.checkOut.value).subscribe({
          next:(res)=>{
            console.log(res);
            if (res.status === "success") {
              window.open(res.session.url, '_self')
            }
          }
        })
      }
    }
  }
}
