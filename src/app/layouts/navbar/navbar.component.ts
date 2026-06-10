import { AuthService } from './../../auth/services/auth.service';
import { Component, computed, inject, PLATFORM_ID } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { FlowbiteService } from '../../core/services/flowbite.service';
import { initFlowbite } from 'flowbite';
import { headerInterceptor } from '../../core/interceptors/header-interceptor';
import { isPlatformBrowser } from '@angular/common';
import { CartComponent } from '../../features/cart/cart.component';
import { CartService } from '../../core/services/cart.service';


@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  private readonly authService = inject(AuthService);
  private readonly cartService = inject(CartService);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);

  count = computed(()=> this.cartService.cartCount());
  logged = computed(()=> this.authService.isLogged())
  constructor(private flowbiteService: FlowbiteService) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.pLATFORM_ID)) {
      if (localStorage.getItem('freshToken')) {
      this.authService.isLogged.set(true);
      this.getCartCount();
    }
    }
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
  }
  getCartCount():void{
    this.cartService.GetLoggedUserCart().subscribe({
      next:(res)=>{
        this.cartService.cartCount.set(res.numOfCartItems);

      }
    })
  }
  logOut():void{
    this.authService.signOut();
  }

}
