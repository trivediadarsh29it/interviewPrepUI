import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategoryServiceService {

  private categoriesSubject = new BehaviorSubject<any[]>([
    { categoryId: 1, categoryName: 'Electronics', description: 'Devices' },
    { categoryId: 2, categoryName: 'Clothing', description: 'Apparel' }
  ]);

  categories$ = this.categoriesSubject.asObservable();

   constructor(private http: HttpClient,
        private router: Router ) { }
  
  getCategories()  {
    return this.categoriesSubject.value;

        }
         // add a new category
  addCategory(category: any) {
    const current = this.categoriesSubject.value;
    this.categoriesSubject.next([...current, category]);
  }

  
}
