import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonInput,
  IonButton,
} from '@ionic/angular/standalone';
import { Products } from 'src/app/services/products';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.page.html',
  styleUrls: ['./product-form.page.scss'],
  standalone: true,
  imports: [
    IonButton,
    IonItem,
    IonInput,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
  ],
})
export class ProductFormPage implements OnInit {
  name:string = '';
  stock:number = 0;
  price:number = 0;

  constructor(private service: Products,private router:Router) {}

  ngOnInit() {} //cierra Init

  async save() {
    console.log(this.name);
    await this.service.create({
      name: this.name,
      stock: this.stock,
      price: this.price,
    });
    console.log(this.name);
    this.router.navigate(['/products']);
  }
} //cierra clase
