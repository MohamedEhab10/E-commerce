import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CategoriesService } from '../../core/services/categories.service';
import { Category } from '../../core/models/category.interface';

@Component({
  selector: 'app-details-categories',
  imports: [RouterLink],
  templateUrl: './details-categories.component.html',
  styleUrl: './details-categories.component.css',
})
export class DetailsCategoriesComponent implements OnInit{
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly categoriesService = inject (CategoriesService);

categoryDataObject = signal<Category>({} as Category);
categoryData = signal<Category[]>([]);
ngOnInit(): void {
  this.activatedRoute.paramMap.subscribe({
      next: (params) => {
        const id = params.get('id');
        if (id) {
          this.getCategories(id);
        }
      }
    });
  }
  getCategories(id:string):void{
    this.categoriesService.getSpecificCategory(id).subscribe({
      next:(res)=>{
        console.log(res.data);
        this.categoryData.set(res.data)

      }
    })
    this.categoriesService.getAllCategories().subscribe({
      next: (res) => {
        const categoriesList: Category[] = res.data;
        const currentCategory = categoriesList.find(cat => cat._id === id);

        if (currentCategory) {
          this.categoryDataObject.set(currentCategory);
        }
      }
    });
  }
}


