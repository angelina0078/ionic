
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonButtons } from '@ionic/angular/standalone';
import { Productos } from 'src/app/productos'; 
import { Carritoservice } from 'src/app/services/carrito'; 
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-carrito',
  templateUrl: './carrito.page.html',
  styleUrls: ['./carrito.page.scss'],
  standalone: true,
  imports: [ IonContent, CommonModule, FormsModule,RouterModule]
})
export class CarritoPage implements OnInit {
  productosEnCarrito: {producto : Productos; cantidad : number}[]=[]

  constructor(private carritoService: Carritoservice, private router : Router) { }

  ngOnInit(): void {
    this.carritoService.carrito$.subscribe((producto)=>{
      this.productosEnCarrito = producto;
    })
  }
  agregarCantidad(index : number){
    this.productosEnCarrito[index].cantidad++
  }
  quitarCantidad(index : number){
    if (this.productosEnCarrito[index].cantidad>1) {
      this.productosEnCarrito[index].cantidad--;
    }
  }
  eliminarProducto(productoId:number){
    this.carritoService.eliminarCarrito(productoId)
  }
  vaciarCarrito(){
    this.carritoService.vaciarCarrito()
  }
  irAFormulario(){
    this.router.navigate(['/compra'])
  }
  calcularTotal():number{
    return this.productosEnCarrito.reduce((total,item)=>
    {return total+item.producto.precio*item.cantidad},0)
  }

}