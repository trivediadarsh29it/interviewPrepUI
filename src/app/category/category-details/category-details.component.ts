import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { CategoryServiceService } from '../category-service.service';

@Component({
  selector: 'app-category-details',
  templateUrl: './category-details.component.html',
  styleUrls: ['./category-details.component.css']
})
export class CategoryDetailsComponent implements OnInit {

  categories: any[]=[];

  @Input() timeTaken!: number;
  @Input() isformvalid: boolean=false;

  @Output() stopTimerEvent = new EventEmitter<void>();
  successMessage: string = '';
  

  constructor(private router: Router, private categoryservice: CategoryServiceService) { }

  onCategoryAdded(categoryName: any) {
    this.successMessage = `You have successfully submitted category: ${categoryName}`;
  }

  ngOnInit(): void {
    this.categoryservice.categories$.subscribe (
      response => {
      
     //console.log(response )
     this.categories = response
     console.log(this.categories )
        
      }
        , error => {
          console.log('error while fetching products '+ error);
        
          return;
        });
      }

      stopTimer() {

        this.stopTimerEvent.emit();
      }
}
