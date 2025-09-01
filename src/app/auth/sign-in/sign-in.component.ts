import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthserviceService } from '../authservice.service';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.css']
})
export class SignInComponent implements OnInit {

  signInForm!:FormGroup
  constructor(private fb:FormBuilder,private router:Router,private service:AuthserviceService) { }

  ngOnInit(): void {
     this.signInForm=this.fb.group({
        email:['',[Validators.email,Validators.required]],
        password:['',[Validators.required]]
     });
  }

  onSignIn(){
    if(this.signInForm.valid)
    this.service.onSignIn(this.signInForm.value).subscribe(data =>{
      console.log(data)
      sessionStorage.setItem('userid',data.userid)
      
  });
    this.router.navigate(["review-add"])
  }

}
