import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Review } from './Reviews';

@Injectable({
  providedIn: 'root'
})
export class ReviewServiceService {

  constructor(private httpClient:HttpClient) { }

  AddReview(form :any):Observable<any>{
    const reviewObj = { ...form, id: 0 }; // add id = 0
    let headers={
      headers: { 'Content-Type': 'application/json' }
    }

  // Convert to JSON string
  const body = JSON.stringify(reviewObj);
    return this.httpClient.post("https://localhost:7200/api/Reviews",body,headers);

  }

  getReview(id:Number):Observable<any>{
    return this.httpClient.get("https://localhost:7200/api/Reviews/"+id);
  }


}
