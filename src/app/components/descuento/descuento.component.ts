import { Component, OnInit } from '@angular/core';
import { DescuentoService } from '../../services/descuento.service';
import { Descuento } from '../../models/descuento.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-descuento',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './descuento.component.html',
  styleUrl: './descuento.component.css'
})
export class DescuentoComponent implements OnInit {
  descuentos: Descuento[] = [];
  descuentoActual: Descuento = {id: 0, nombre: '', porcentaje: 0};
  edit: boolean = false;

  constructor(private descuentoService: DescuentoService){}

  ngOnInit(): void {
    this.cargarDescuentos();
  }

  cargarDescuentos(): void{
    this.descuentoService.getDescuentos().subscribe((data) => {
      this.descuentos = data;
    })
  }

  saveDescuento(): void{
    if (this.edit && this.descuentoActual.id) {
      this.descuentoService
      .updateDescuento(this.descuentoActual.id, this.descuentoActual)
      .subscribe({
    next: () => {
      this.cargarDescuentos();
      this.resetForm();
    },
    error: (err) => {
      console.error('❌ Error al actualizar descuento:', err);
    }
    });
    } else {
      this.descuentoService.createDescuento(this.descuentoActual).subscribe(() => {
        this.resetForm();
        this.cargarDescuentos();
      });
    }
  }

  update(descuento: Descuento): void {
      this.descuentoActual = { ...descuento };
      this.edit = true;
  }

  deleteDescuento(id: number): void {
    if (confirm('¿Seguro que querés eliminar este descuento?')) {
      this.descuentoService.deleteDescuento(id).subscribe(() => {
        this.cargarDescuentos();
      });
    }
  }

  resetForm(): void {
    this.descuentoActual = { nombre: '', porcentaje: 0 };
    this.edit = false;
  }
}
