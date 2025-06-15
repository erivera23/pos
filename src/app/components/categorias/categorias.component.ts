import { Component, OnInit } from '@angular/core';
import { CategoriaService } from '../../services/categoria.service';
import { Categoria } from '../../models/categoria.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './categorias.component.html',
  styleUrl: './categorias.component.css'
})
export class CategoriasComponent implements OnInit{
  categorias: Categoria[] = [];
  categoriaActual: Categoria = { nombre: '' };
  edit: boolean = false;

  constructor(private categoriaService: CategoriaService){}

  ngOnInit(): void {
    this.cargarCategorias();
  }

  cargarCategorias(): void {
    this.categoriaService.getCategorias().subscribe((data) => {
      this.categorias = data;
    });
  }

  saveCategoria(): void {
    if (this.edit && this.categoriaActual.id) {
      this.categoriaService
      .updateCategoria(this.categoriaActual.id, this.categoriaActual)
      .subscribe({
    next: () => {
      this.cargarCategorias();
      this.resetForm();
    },
    error: (err) => {
      console.error('❌ Error al actualizar categoría:', err);
    }
    });
    } else {
      this.categoriaService.createCategoria(this.categoriaActual).subscribe(() => {
        this.resetForm();
        this.cargarCategorias();
      });
    }
  }

  update(categoria: Categoria): void {
    this.categoriaActual = { ...categoria };
    this.edit = true;
  }

  deleteCategory(id: number): void {
    if (confirm('¿Seguro que querés eliminar esta categoría?')) {
      this.categoriaService.deleteCategoria(id).subscribe(() => {
        this.cargarCategorias();
      });
    }
  }

  resetForm(): void {
    this.categoriaActual = { nombre: '' };
    this.edit = false;
  }
}
