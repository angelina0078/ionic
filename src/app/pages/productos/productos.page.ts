
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonToolbar } from '@ionic/angular/standalone';
import { Productos } from 'src/app/productos';
import { Productservice } from 'src/app/services/productos';
import { Buscadorservice } from 'src/app/services/buscador'; 
import { Carritoservice } from 'src/app/services/carrito'; 
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-productos',
  templateUrl: './productos.page.html',
  styleUrls: ['./productos.page.scss'],
  standalone: true,
  imports: [IonContent, IonToolbar, CommonModule, FormsModule,RouterModule]
})
export class ProductosPage implements OnInit {
  ProductosDIS:{producto:Productos;cantidad : number}[]=[];
 
 
 busc:string='';

  constructor(private productService: Productservice, 
    private carritoService:Carritoservice,
    private buscadorservice:Buscadorservice
  ) { 
    
  }

  ngOnInit() {
    this.productService.product$.subscribe((producto)=>{
        this.ProductosDIS=producto;
      });
      this.buscadorservice.filtro$.subscribe(valor => {
      this.busc = valor;
    
    })
    
      
  }

  agregar(producto: Productos) {
    this.carritoService.agregarAlcarrito(producto);
    alert('Producto agregado al carrito');

  }
  productoSeleccionado: Productos | null = null;//guarda el producto seleccionado aunque al principio empienza en null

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
 filtrarPorCategoria(valor: string): void {
   this.productService.filtrarPorCategoria(valor)
  }
  searchTerm: string = '';
  selectedCategory: string = '';
  selectedBrad: string = '';
  minprecio: number | null = null;
  maxprecio: number | null = null;
  get categories(): string[] {
    return [...new Set(this.productService.Productos.map(p => p.categoria))]
  }
 
  onSearch(event: Event): void {
    event.preventDefault();
  }
  resetFilter(): void {
    this.searchTerm = ''
    this.selectedCategory = ''
    this.selectedBrad = ''
    this.minprecio = null;
    this.maxprecio = null;
  }


  get filteredProducts(): Productos[] {
    return this.productService.Productos.filter(p => (
      this.searchTerm === '' || p.nombre.toLocaleLowerCase().includes(this.searchTerm.toLocaleLowerCase())
    ) &&
      (this.selectedCategory === '' || p.categoria === this.selectedCategory) &&
      (this.minprecio === null || p.precio >= this.minprecio) &&
      (this.maxprecio === null || p.precio <= this.maxprecio))
  }
  buscarproductos(){
    this.productService.buscarProductos()
  }
  get productosParaMostrar(): Productos[] {
    // si hay productos buscados, muestro esos
    if (this.productService.productosBuscados && this.productService.productosBuscados.length > 0) {
      return this.productService.productosBuscados;
    }


    // si no hay búsqueda, muestro los filtrados
    return this.filteredProducts;



  }

}


