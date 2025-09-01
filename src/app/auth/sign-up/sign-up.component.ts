import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { User } from '../user';
import { AuthserviceService } from '../authservice.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})
export class SignUpComponent implements OnInit {

  signUpForm!:FormGroup
  userDetails!:User
  constructor(private fb:FormBuilder,private service:AuthserviceService,private router:Router) { }
  signupuser!:User
  ngOnInit(): void {
    this.signUpForm=this.fb.group({
      firstname:['',[Validators.required]],
      lastname:['',[Validators.required]],
      email:['',[Validators.required]],
      password:['',[Validators.required]],
      role:['',[Validators.required]],
      address:['',[Validators.required]],
      status:['',[Validators.required]],

    })
  }
  onSignUp(){
    if(this.signUpForm.valid){
      this.userDetails=this.signUpForm.value;
      this.service.onSignUp(this.userDetails).subscribe(data=>{
        console.log(data)
        this.router.navigate(['review-add'])
      })
    }
  }

}
