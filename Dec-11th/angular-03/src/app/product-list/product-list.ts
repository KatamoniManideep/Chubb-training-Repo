import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {

  showProducts=true;
  selectedCategory="Electronics";

  products=[
    {id:101,name:"Laptop",category:"Electonics",price:60000,stock:5},
    {id:102,name:"Sofa",category:"Furniture",price:32000,stock:0},
    {id:103,name:"Mouse",category:"Electonics",price:900,stock:19},
    {id:104,name:"Adapter",category:"Electonics",price:1700,stock:11},
    {id:105,name:"Chain",category:"Accessories",price:5000,stock:3}
  ];

  toggleProducts(){
    this.showProducts=!this.showProducts;
  }

  deleteProduct(id:number){
    this.products=this.products.filter(e=>e.id!==id);
  }

  clearProducts(){
    this.products=[];
  }

  changeCategory(nCategory:string){
    this.selectedCategory=nCategory;
  }
}
