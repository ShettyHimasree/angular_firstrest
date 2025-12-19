import { Component } from '@angular/core';
import { Loan } from '../../Loan';
@Component({
  selector: 'app-addloan',
  templateUrl: './addloan.component.html',
  styleUrl: './addloan.component.css'
})

export class AddloanComponent {
  loan: Loan = new Loan(0, '', '', 0, 0, false,0);

  onSubmit() {
    console.log('Form submitted!', this.loan);
    alert('Product submitted successfully!');
  }
}
