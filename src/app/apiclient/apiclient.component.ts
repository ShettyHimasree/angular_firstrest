import { Component } from '@angular/core';
import { ApiService } from '../api.service';
import { Loan } from '../../Loan';

@Component({
  selector: 'app-apiclient',
  templateUrl: './apiclient.component.html',
  styleUrl: './apiclient.component.css'
})
export class ApiclientComponent {
  loan:any;
  loanId?:any;
  loanAll:any;
  loadIdd:any;
  constructor(private apiService:ApiService){

  }
getAllLoan():void{

    this.apiService.getLoansAll().subscribe((loan)=>{
       this.loanAll = loan;
      console.log("date borrowed : "+this.loanAll[0]?.dateBorrowed);
    })
    // this.product = this.dataService.getProductById(this.productId);
  }

  fetchProductById():void{
     this.apiService.getProductById(this.loanId).subscribe((loan)=>{
       this.loan = loan;
       console.log("date borrowed : "+this.loan?.dateBorrowed);
    })
   // return this.loan;
  }
  deleteId():void{
    this.apiService.deleteById(this.loadIdd).subscribe(()=>{
     window.alert("Id deleted !! "+this.loadIdd);
    })
  }

}
