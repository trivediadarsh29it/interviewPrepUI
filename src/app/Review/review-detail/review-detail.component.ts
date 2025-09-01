import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Route } from '@angular/router';
import { ReviewServiceService } from '../review-service.service';
import { Review } from '../Reviews';

@Component({
  selector: 'app-review-detail',
  templateUrl: './review-detail.component.html',
  styleUrls: ['./review-detail.component.css']
})
export class ReviewDetailComponent implements OnInit {

  userId!:Number
  reviews!:Review[]
  constructor(private route:ActivatedRoute,private service:ReviewServiceService) { }

  ngOnInit(): void {
    this.userId = Number(this.route.snapshot.paramMap.get('id'));
    console.log(this.userId) 
    this.service.getReview(this.userId).subscribe(value=>{
      this.reviews=value;
      console.log(value)
    });
  }

}
