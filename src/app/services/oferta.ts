import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { Productos } from '../productos'; 
import { Productservice } from './productos';

@Injectable({
  providedIn: 'root'
})
export class Ofertas {
  private ofertaSubject = new BehaviorSubject<Productos[]>([]);

  
  constructor(private productService: Productservice) {
    
  }
  ofertas$ = this.productService.productos$.pipe(
    map(productos => productos.filter(p => Number(p.oferta) > 0))
  );

}
