import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder,FormGroup, Validators } from '@angular/forms';
import { Interface } from 'readline';
import { Review } from '../Reviews';
import { ReviewServiceService } from '../review-service.service';
import { Router, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-review-add',
  templateUrl: './review-add.component.html',
  styleUrls: ['./review-add.component.css']
})


export class ReviewAddComponent implements OnInit {

  constructor(private fb:FormBuilder,private httpClient:ReviewServiceService,private router:Router) { }
   @Input() productId!: number;
   @Output() reviewAdded = new EventEmitter<void>();
  reviewForm!: FormGroup;
  

ngOnInit(): void {
  let userId=sessionStorage.getItem('userid');
  this.reviewForm = this.fb.group({
    comment: ['', [Validators.required, Validators.minLength(5)]],
    rating: [1, Validators.required], // default empty (user must choose)
    productId: [this.productId, Validators.required],
    userId: [userId, Validators.required]
  });
}



  
  onSubmit()
  {
    if(!this.reviewForm.invalid){
      const form:any=this.reviewForm.value;
      console.log(form);
      this.httpClient.AddReview(form).subscribe(value=>{
        console.log(value);
      });


    }

    this.reviewAdded.emit(); 
    
  }

}
