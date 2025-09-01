import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from './user';

@Injectable({
  providedIn: 'root'
})
export class AuthserviceService {

   signinurl:string="https://localhost:7200/api/Users/login";
  constructor(private httpclient:HttpClient) { }
  onSignIn(signIn:any):Observable<any>{
      const header={ headers : {
        'content-type':'application/json'
      }}
      const userDetails=JSON.stringify(signIn);
      return this.httpclient.post(this.signinurl,userDetails,header);
  }

  onSignUp(userLogIn:User):Observable<any>{
      const header={ headers : {
        'content-type':'application/json'
      }}
      return this.httpclient.post("https://localhost:7200/api/Users",userLogIn,header);
  }

}
