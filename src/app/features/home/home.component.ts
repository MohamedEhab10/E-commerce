import { Component } from '@angular/core';
import { CategoryHomeComponent } from './components/category-home/category-home.component';
import { ProductsHomeComponent } from './components/products-home/products-home.component';
import { SliderComponent } from './components/slider/slider.component';

@Component({
  selector: 'app-home',
  imports: [SliderComponent , CategoryHomeComponent, ProductsHomeComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {}
