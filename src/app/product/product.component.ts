import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {

  product = {
    name: "Echelle",
    price: 54.99
  };

  constructor() { }

  ngOnInit(): void {
  }

}
