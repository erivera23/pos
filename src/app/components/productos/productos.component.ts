import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto.service';
import { CategoriaService } from '../../services/categoria.service';
import { ImpuestoService } from '../../services/impuesto.service';
import { Producto } from '../../models/producto.model';
import { Categoria } from '../../models/categoria.model';
import { Impuesto } from '../../models/impuesto.model';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css'
})
export class ProductosComponent implements OnInit {
  impuestos: Impuesto[] = [];
  categorias: Categoria[] = [];
  productos: Producto[] = [];

  productoActual: Producto = this.nuevoProducto();

  edit = false;

  constructor(
    private productoService: ProductoService,
    private categoriaService: CategoriaService,
    private impuestoService: ImpuestoService
  ){}

  ngOnInit(): void {
    this.getProductos();
    this.getImpuestos();
    this.getCategorias();
  }

  private nuevoProducto(): Producto {
    return {
      nombre: '',
      precio: 0,
      categoria_id: null,
      impuesto_id: null,
      stock: 0 // aunque no lo uses ahora, lo dejamos neutro
    };
  }

  getProductos(): void {
    this.productoService.getProductos().subscribe(data => {
      this.productos = data;
    });
  }

  getImpuestos(): void {
    this.impuestoService.getImpuestos().subscribe((res) => {
      this.impuestos = res;
    })
  }

  getCategorias(): void{
    this.categoriaService.getCategorias().subscribe((res) => {
      this.categorias = res;
    })
  }

  saveProducto() {
    if(this.edit && this.productoActual.id){
      this.productoService.updateProducto(this.productoActual.id, this.productoActual).subscribe(() => {
        this.getProductos();
        this.cancelar();
      })
    } else {
      this.productoService.createProducto(this.productoActual).subscribe(() => {
      this.getProductos();
      this.productoActual = this.nuevoProducto();
    });
    }
    
  }

  updateProducto(producto: Producto): void{
    this.productoActual = {...producto};
    this.edit = true;
  }

  deleteProducto(id: number) {
    if(confirm('Estas seguro de eliminar este producto?')){
      this.productoService.deleteProducto(id).subscribe(() => {
      this.getProductos();
    });
    } 
  }

  cancelar(){
    this.productoActual = this.nuevoProducto();
    this.edit = false;
  }

  getNombreCategoria(id: number | null): string{
    const cat = this.categorias.find((c) => c.id === id);
    return cat ? cat.nombre : 'Sin categoria';
  }

  getNombreImpuesto(id: number | null): string {
    const imp = this.impuestos.find((i) => i.id === id);
    return imp ? `${imp.nombre} (${imp.porcentaje}%)` : 'Exento';
  }

}
