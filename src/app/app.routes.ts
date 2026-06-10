import { Routes } from '@angular/router';
import { authGuard } from './auth/guard/auth-guard';
import { CategoriesComponent } from './features/categories/categories.component';
import { CheckoutComponent } from './features/checkout/checkout.component';





export const routes: Routes = [
  {path:"", loadComponent: ()=> import('./features/home/home.component').then((c)=>c.HomeComponent), title: 'Home Page'},
  {path:"brands", loadComponent: ()=> import('./features/brands/brands.component').then((c)=> c.BrandsComponent), title: 'Brands Page'},
  {path: "cart", loadComponent: ()=> import("./features/cart/cart.component").then((c)=> c.CartComponent), title: "Cart Page", canActivate:[authGuard]},
  {path: "categories", loadComponent: ()=> import("./features/categories/categories.component").then((c)=> CategoriesComponent), title: "Categories Page"},
  {path: "checkout/:id", loadComponent: ()=> import("./features/checkout/checkout.component").then((c)=> CheckoutComponent), title: "Checkout Page", canActivate:[authGuard]},
  {path: "details/:id/:slug", loadComponent: ()=> import("./features/details/details.component").then((c)=> c.DetailsComponent), title: "Details Page"},
  {path: "forget", loadComponent: ()=> import("./features/forget/forget.component").then((c)=> c.ForgetComponent), title: "Forget Page"},
  {path: "login", loadComponent: ()=> import("./features/login/login.component").then((c)=> c.LoginComponent), title: "Login Page"},
  {path: "allorders", loadComponent: ()=> import("./features/orders//orders.component").then((c)=> c.OrdersComponent), title: "Orders Page", canActivate:[authGuard]},
  {path: "register", loadComponent: ()=> import("./features/register/register.component").then((c)=> c.RegisterComponent), title: "Register Page"},
  {path: "shop", loadComponent: ()=> import("./features/shop/shop.component").then((c)=> c.ShopComponent), title: "Shop Page"},
  {path: "wishlist", loadComponent: ()=> import("./features/wishlist/wishlist.component").then((c)=> c.WishlistComponent), title: "Wishlist Page", canActivate:[authGuard]},
  {path: "details-categories/:id/:slug", loadComponent: ()=> import("./features/details-categories/details-categories.component").then((c)=> c.DetailsCategoriesComponent), title: "Details Page"},
  {path: "**", loadComponent:()=> import('./features/notfound/notfound.component').then((c)=> c.NotfoundComponent), title: "Not Found Page"}
];
