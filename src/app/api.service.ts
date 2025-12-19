import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Loan } from '../Loan';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(private http:HttpClient){
     
}
getProductById(loanId:any):Observable<Loan>{

    const url : string ="http://localhost:3333/loan/api/v1.0/fetch/"+loanId;
    return this.http.get(url);


  }   
  getLoansAll():Observable<Loan>{

    const url : string ="http://localhost:3333/loan/api/v1.0/all";
    return this.http.get(url);
  }

  deleteById(loanId:any):Observable<Loan>{
    const url : string ="http://localhost:3333/loan/api/v1.0/remove/"+loanId;
    return this.http.delete(url);
  }

  fetchPhotos():Observable<any>{

    const url : string ="https://jsonplaceholder.typicode.com/photos";
    return this.http.get(url);
  }

}
