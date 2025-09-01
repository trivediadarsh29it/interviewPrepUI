import { Component, OnDestroy, OnInit, Output } from '@angular/core';
import { CategoryServiceService } from '../category-service.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { EventEmitter } from '@angular/core';

@Component({
  selector: 'app-category-add',
  templateUrl: './category-add.component.html',
  styleUrls: ['./category-add.component.css']
})
export class CategoryAddComponent implements OnInit,OnDestroy {

  constructor(private catService:CategoryServiceService, private fb:FormBuilder,private router:Router) { }
  timerToggle:boolean=true;
  categories:any[]=[];
  categoryFormGroup!:FormGroup;
  isSubmitted:boolean=false

  elapsedSeconds: number = 0;
  private intervalId: any;

  //@Output() catSubmitted= new EventEmitter<any>();
  

  ngOnInit(): void {
    this.isSubmitted=false;
     this.categoryFormGroup=this.fb.group({
      categoryId:[null,Validators.required],
      categoryName:['',Validators.required],
      description:['']
     })
      
     this.startTimer();
  }
  stopTimer() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
  startTimer() {
    this.intervalId = setInterval(() => {
      this.elapsedSeconds++;
    }, 1000);
  }
  // Child will call this through event
  onChildStopTimer() {
    this.stopTimer();
  }

  onSubmit(){
    if(this.categoryFormGroup.valid){
      this.catService.addCategory(this.categoryFormGroup.value);
      this.categoryFormGroup.reset();
      this.isSubmitted=true;
      this.stopTimer();
      //this.catSubmitted.emit(this.categoryFormGroup.value.categoryName)
    }
   // this.router.navigate(['/category']);
  }

  ngOnDestroy() {
    this.stopTimer();
  }

}
