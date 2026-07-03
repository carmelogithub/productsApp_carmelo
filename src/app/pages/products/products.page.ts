import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar, IonButton, IonList, IonItem } from '@ionic/angular/standalone';
import { Products } from 'src/app/services/products';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  templateUrl: './products.page.html',
  styleUrls: ['./products.page.scss'],
  standalone: true,
  imports: [IonItem, IonList, IonButton, RouterLink,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
  ],
})
export class ProductsPage implements OnInit {
  products: any[] = [];

  constructor(private service: Products) {}

  ngOnInit() {} //cierra init

  async ionViewWillEnter() {
    this.products = await this.service.getProducts();
  }
  async delete(id: number) {
    await this.service.delete(id);
    await this.ionViewWillEnter();
  }
} //cierra clase
