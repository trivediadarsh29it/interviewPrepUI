import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from './Product';

@Injectable({
  providedIn: 'root'
})
export class ProductserviceService {

  constructor(private httpclient:HttpClient) { }

   header={ headers : {
        'content-type':'application/json'
      }}


  PUT(){
    
  }
  Post(product:Product):Observable<any>{
    return this.httpclient.post("https://localhost:7200/api/Products",JSON.stringify(product),this.header);
  }

  Get():Observable<any>{
    return this.httpclient.get("https://localhost:7200/api/Products",this.header);
  }
    Delete(id:number):Observable<any>{
    return this.httpclient.delete("https://localhost:7200/api/Products/"+id,this.header);
  }
}
