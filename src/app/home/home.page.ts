
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';
import { Ofertas } from '../services/oferta';
import { Productos } from '../productos';
import { Productservice } from '../services/productos';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [ IonContent, CommonModule, RouterLink,RouterModule],
})
export class HomePage implements OnInit {
  sabores=[
    {
      id:1,
      img:'assets/imagenes/logochocolate.png',
      nombre:'Chocolate',
    },
    {
      id:2,
      img:'assets/imagenes/logolimon.jpg',
      nombre:'Limon',
    },
    {
      id:3,
      img:'assets/imagenes/logofrutal.png',
      nombre:'Frutal',
    },
    {
      id:4,
      img:'assets/imagenes/logonaranja.jpg',
      nombre:'Naranja',

    },
    {
      id:5,
      img:'assets/imagenes/glutenlogo.jpg',
      nombre:'Sin gluten/Integral',
    },
    {
      id:6,
      img: 'assets/imagenes/logovainilla.png',
      nombre:'Vainilla',
    }
  ]

  productosEnOferta: Productos[] = [];
  productdis: {producto:Productos;cantidad : number} []=[];

  constructor(private ofertaService: Ofertas,
    private productservice:Productservice
  ) {}

  ngOnInit(): void {
    this.ofertaService.ofertas$.subscribe(ofertas => {
      this.productosEnOferta = ofertas;
    });
    this.productservice.product$.subscribe(productos=>{
      this.productdis=productos;
    })
  }
}
