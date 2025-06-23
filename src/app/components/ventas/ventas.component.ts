import { Component, OnInit } from '@angular/core';
import { CategoriaService } from '../../services/categoria.service';
import { ProductoService } from '../../services/producto.service';
import { DescuentoService } from '../../services/descuento.service';
import { Categoria } from '../../models/categoria.model';
import { Producto } from '../../models/producto.model';
import { Descuento } from '../../models/descuento.model';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ventas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ventas.component.html',
  styleUrl: './ventas.component.css'
})
export class VentasComponent implements OnInit {
  categorias: Categoria[] = [];
  productos: Producto[] = [];
  descuentos: Descuento[] = [];

  productosFiltrados: Producto[] = [];

  carrito: any[] = [];

  subtotal = 0;
  impuestoTotal = 0;
  total = 0;
  totalDescuento = 0;
  filtroProducto: string = '';
  categoriaSeleccionada: number | null = null;

  

  descuentoSeleccionado: any = null;

  constructor(private categoriaService: CategoriaService, private productoService: ProductoService, private descuentoService: DescuentoService){}

  ngOnInit(): void {
    this.cargarCategorias();
    this.cargarProductos();
    this.cargarDescuentos();
  }

  get productosFilter() {
  return this.productos.filter(p => {
    const coincideCategoria = this.categoriaSeleccionada
      ? p.categoria_id === this.categoriaSeleccionada
      : true;

    const coincideTexto = this.filtroProducto
      ? p.nombre.toLowerCase().includes(this.filtroProducto.toLowerCase())
      : true;

    return coincideCategoria && coincideTexto;
  });
}


  cargarCategorias() {
    // llamar al servicio y llenar this.categorias
    this.categoriaService.getCategorias().subscribe(data => {
      this.categorias = data;
    })
    
  }

  cargarProductos() {
    // llamar al servicio y llenar this.productos
    this.productoService.getProductos().subscribe(data => {
      this.productos = data;
    })
    this.productosFiltrados = this.productos;
  }

  cargarDescuentos(){
    this.descuentoService.getDescuentos().subscribe(data => {
      this.descuentos = data;
    })
  }

  filtrarPorCategoria(id: number | null) {
    this.categoriaSeleccionada = id;
  }

  agregarAlCarrito(p: Producto) {
    const encontrado = this.carrito.find(item => item.id === p.id);
    if (encontrado) {
      encontrado.cantidad += 1;
      encontrado.total = encontrado.precio * encontrado.cantidad;
    } else {
      this.carrito.push({
        ...p,
        cantidad: 1,
        total: p.precio
      });
    }
    this.recalcularTotales();
  }

  quitarDelCarrito(p: any) {
    this.carrito = this.carrito.filter(item => item.id !== p.id);
    this.recalcularTotales();
  }

  disminuirDelCarrito(item: Producto){
    const index = this.carrito.findIndex(p => p.id == item.id);
    if (index !== -1) {
    if (this.carrito[index].cantidad > 1) {
      this.carrito[index].cantidad--;
      this.carrito[index].total = this.carrito[index].precio * this.carrito[index].cantidad;
    } else {
        // Si ya está en 1, al restar lo quitamos del carrito
        this.quitarDelCarrito(item);
      }

      this.recalcularTotales();
    }
  }

  recalcularTotales() {
    this.subtotal = this.carrito.reduce((sum, item) => sum + item.precio * item.cantidad, 0);

    let descuento = this.descuentoSeleccionado
                    ? this.subtotal * this.descuentoSeleccionado.porcentaje / 100
                    : 0;

    this.impuestoTotal = this.carrito.reduce((sum, item) => {
      let descuento = this.descuentoSeleccionado ? item.precio * item.cantidad * this.descuentoSeleccionado.porcentaje / 100 : 0;
      const impuesto = item.impuesto_porcentaje || 0;
      let total = (item.precio * item.cantidad  - descuento) * impuesto / 100;
      
      
      return sum + ((item.precio * item.cantidad  - descuento) * impuesto / 100);
    }, 0);
    
    this.totalDescuento = descuento;
    this.total = this.subtotal + this.impuestoTotal - this.totalDescuento;
  }

  facturar() {
    alert('Factura emitida (aquí se conecta con backend)');
    // Aquí conectamos con backend y guardamos la venta
  }

}
