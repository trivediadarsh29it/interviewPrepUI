import { Component, OnInit } from '@angular/core';
import { Product } from '../Product';
import { ProductserviceService } from '../productservice.service';

@Component({
  selector: 'app-productdetails',
  templateUrl: './productdetails.component.html',
  styleUrls: ['./productdetails.component.css']
})
export class ProductdetailsComponent implements OnInit {

  productId:number=0;
  products!:Product []
  reviewAdded:boolean=false;
  reviewRequested:boolean=false
  constructor(private service:ProductserviceService) { }

  ngOnInit(): void {
    this.Get();
  }
  onAddReview(product:Product){
    this.productId=product.productId;
    this.reviewRequested=!this.reviewRequested
  }
  onDelete(product:Product){
      this.service.Delete(product.productId).subscribe(data=>{
        this.products = [...this.products.filter(p => p.productId !== product.productId)];
        console.log(this.products)
      });
      
  }
  onReviewAdded(){
    this.reviewAdded=true
    setTimeout(() => {
      this.reviewAdded=false;
      this.reviewRequested=false;
    }, 3000);
  }
  Get(){
    this.service.Get().subscribe(data=>{
      this.products=data;
    })
  }

}
