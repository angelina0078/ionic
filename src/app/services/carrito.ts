import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Productos } from '../productos'; 

@Injectable({
  providedIn: 'root'
})
export class Carritoservice {
  private carritoSubject = new BehaviorSubject<{ producto: Productos; cantidad: number }[]>([]);
  carrito$ = this.carritoSubject.asObservable();
  agregarAlcarrito(producto: Productos) {
    const productos = this.carritoSubject.getValue();
    const encontrado = productos.find(p => p.producto.id === producto.id)
    if (encontrado) {
      encontrado.cantidad++
    } else {
      this.carritoSubject.next([...productos, { producto, cantidad: 1 }])
    }
  }
  eliminarCarrito(productoId: number) {
    const productos = this.carritoSubject.getValue().filter(p => p.producto.id !== productoId)
    this.carritoSubject.next(productos)

  }
  vaciarCarrito() {
    this.carritoSubject.next([])
  }
  realizarCompra() {

  }
  actualizarCantidad(productoId: number, nuevaCantidad: number) {
    const producto = this.carritoSubject.getValue().map(item => {
      if (item.producto.id === productoId) {
        return { ...item, cantidad: nuevaCantidad }
      }
      return item
    })
    this.carritoSubject.next(producto);
  }
  obtenerProductos(): { producto: Productos; cantidad: number }[] {
    return this.carritoSubject.getValue();
  }
  obtenerTotal(): number {
    const producto = this.carritoSubject.getValue();
    return producto.reduce((total, item) => total + item.producto.precio * item.cantidad, 0)
  }
}
