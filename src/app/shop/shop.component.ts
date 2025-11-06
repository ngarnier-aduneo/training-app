import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-shop',
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.scss']
})
export class ShopComponent implements OnInit {

  products = [
    {
      name: "Echelle",
      price: 54.99
    },
    {
      name: "Stylo",
      price: 3.49
    },
    {
      name: "Echelle",
      price: 54.99
    },
    {
      name: "Arrosoir",
      price: 33.36
    },
    {
      name: "Peigne",
      price: 9.99
    }
  ];

  constructor() { }

  ngOnInit(): void {
  }

}
