
import { Component } from '@angular/core';
import { Product } from '../../Product';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent {
  product: Product = new Product('', '', '', 0, 0, '');

  onSubmit() {
    console.log('Form submitted!', this.product);
    alert('Product submitted successfully!');
  }
}
