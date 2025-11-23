
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { Productservice } from 'src/app/services/productos'; 
import { Ofertas } from 'src/app/services/oferta'; 
import { Productos } from 'src/app/productos'; 
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-ofertas',
  templateUrl: './ofertas.page.html',
  styleUrls: ['./ofertas.page.scss'],
  standalone: true,
  imports: [IonContent, CommonModule, FormsModule,RouterModule]
})
export class OfertasPage implements OnInit {

  constructor(private productservice:Productservice,
   private ofertaservice:Ofertas
  ) { }
   productosEnOferta: Productos[] = [];
    productdis: {producto:Productos;cantidad : number} []=[];

  ngOnInit() {
    this.ofertaservice.ofertas$.subscribe(Ofertas => {
      this.productosEnOferta = Ofertas;
    });
    this.productservice.product$.subscribe(productos=>{
      this.productdis=productos;
    })
  }
  productoSeleccionado: Productos | null = null;

  productoSeleccionadoC: Productos | null = null;
  mostrardescripcion(producto: Productos) {
    if (this.productoSeleccionado === producto) {
      this.productoSeleccionado = null; // Oculta si ya estaba seleccionado
    } else {
      this.productoSeleccionado = producto; // Muestra el nuevo
    }
  }
  mostrarcaracteristicas(producto: Productos) {
    if (this.productoSeleccionadoC === producto) {
      this.productoSeleccionadoC = null; // Oculta si ya estaba seleccionado
    } else {
      this.productoSeleccionadoC = producto; // Muestra el nuevo
    }
  }
 /* agregarF(producto: Productos) {
    this.favoritoService.agregarFavorito(producto);
    alert('Producto agregado a favoritos')

  }*/

}

