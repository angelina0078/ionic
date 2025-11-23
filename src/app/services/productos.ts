import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Productos } from '../productos';
@Injectable({
  providedIn: 'root'
})
export class Productservice {
  private productSubjet = new BehaviorSubject<{ producto: Productos; cantidad: number }[]>([]);
  private productosSubject = new BehaviorSubject<Productos[]>([]);
  productos$ = this.productosSubject.asObservable();

  product$ = this.productSubjet.asObservable()
  productOff: Productos[] = [];

  Productos: Productos[] = [
    {
      id: 1,
      nombre: 'Budin de chocolate con chispas de chocolate',
      descripcion: 'esponjoso, casero',
      precio: 5000,
      img: 'assets/imagenes/recetas-navidenas-como-hacer-budin-chocolate.webp',
      disponibilidad: true,
      categoria: 'Chocolate',
      oferta: 0,
      stock: 5,
      caracteristicas: 'ingredientes',


    },
    {
      id: 2,
      nombre: 'Budin frutal con mix secos',
      descripcion: 'esponjoso, casero',
      precio: 4500,
      img: 'assets/imagenes/317148274_532946915398362_275274228746156087_n.jpg',
      disponibilidad: true,
      categoria: 'Frutal',
      oferta: 10,
      stock: 5,
      caracteristicas: 'ingredientes',


    },
    {
      id: 3,
      nombre: 'Budin de pan',
      descripcion: 'esponjoso, casero',
      precio: 7000,
      img: 'assets/imagenes/Pudin-de-pan-casero-2-1200x803.webp',
      disponibilidad: true,
      categoria: 'De pan',
      oferta: 10,
      stock: 5,
      caracteristicas: 'ingredientes',


    },
    {
      id: 4,
      nombre: 'Budin de limon con frambuesas',
      descripcion: 'esponjoso, casero',
      precio: 5500,
      img: '/assets/imagenes/f9b797cca5f7df149bc6e1a2bd4f72e1.jpg',
      disponibilidad: true,
      categoria: 'Limon',
      oferta: 15,
      stock: 5,
      caracteristicas: 'ingredientes',


    },
    {
      id: 5,
      nombre: 'Budin integral de manzana sin gluten',
      descripcion: 'esponjoso, casero',
      precio: 8000,
      img: 'assets/imagenes/a944ce6c68b2d5a016a80295a7141cbe.jpg',
      disponibilidad: true,
      categoria: 'Sin gluten/Integral',
      oferta: 5,
      stock: 5,
      caracteristicas: 'ingredientes',


    },
    {
      id: 6,
      nombre: 'Budin de naranja integral',
      descripcion: 'esponjoso, casero',
      precio: 8500,
      img: '/assets/imagenes/Budin-Integral-de-Naranja-y-Miel-II.webp',
      disponibilidad: true,
      categoria: 'Sin gluten/Integral',
      oferta: 10,
      stock: 5,
      caracteristicas: 'ingredientes',


    },
    {
      id: 7,
      nombre: 'Budin de vainilla con chips de chocolate',
      descripcion: 'esponjoso, casero',
      precio: 5000,
      img: 'assets/imagenes/este-budin-le-encantara-todo-el-mundo-creenos-y-preparalo.webp',
      disponibilidad: true,
      categoria: 'Vainilla',
      oferta: 20,
      stock: 5,
      caracteristicas: 'ingredientes',


    },
  ]
  constructor() {
    // Emitimos la lista inicial al BehaviorSubject
    this.productosSubject.next(this.Productos);
  }
  productosFiltrados: Productos[] = []
  productosBuscados: Productos[] = []
  busc: string = '';





  filtrarPorCategoria(valor: string): void {
    if (valor === "Todos") {
      this.productosFiltrados = this.Productos
      console.log(this.productosFiltrados)

    } else {
      this.productosFiltrados = this.Productos.filter(p => p.categoria === valor)/**realiza un arreglo con los productos filtrados segun su categoria */
      console.log(this.productosFiltrados)

    }




  }
  searchTerm: string = '';
  selectedCategory: string = '';
  selectedBrad: string = '';
  minprecio: number | null = null;
  maxprecio: number | null = null;
  get categories(): string[] {
    return [...new Set(this.Productos.map(p => p.categoria))]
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
    return this.Productos.filter(p => (
      this.searchTerm === '' || p.nombre.toLocaleLowerCase().includes(this.searchTerm.toLocaleLowerCase())
    ) &&
      (this.selectedCategory === '' || p.categoria === this.selectedCategory) &&
      (this.minprecio === null || p.precio >= this.minprecio) &&
      (this.maxprecio === null || p.precio <= this.maxprecio))
  }
  buscarProductos() {
    if (!this.busc || this.busc.trim() === '') {
      // si no hay búsqueda, muestro filtrados (no todos)
      this.filteredProducts;
    } else {
      const termino = this.busc.toLowerCase();

      this.productosBuscados = this.filteredProducts.filter(p =>
        p.nombre.toLowerCase().includes(termino) ||
        p.descripcion.toLowerCase().includes(termino) ||
        p.categoria.toLowerCase().includes(termino)
      );
    }
  }
 



}