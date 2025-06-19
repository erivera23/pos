import { Component, OnInit } from '@angular/core';
import { MetodoPago } from '../../models/metodopago.model';
import { MetodopagoService } from '../../services/metodopago.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-metodo-pago',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './metodo-pago.component.html',
  styleUrl: './metodo-pago.component.css'
})
export class MetodoPagoComponent {
  metodos: MetodoPago[] = [];
  metodoActual: MetodoPago = this.nuevoMetodo();
  edit = false;

  constructor(private metodoPagoService: MetodopagoService){}

  ngOnInit(): void {
    this.getMetodos();
  }

  private nuevoMetodo(): MetodoPago {
    return { nombre: '' };
  }

  getMetodos(): void {
    this.metodoPagoService.getAll().subscribe((res) => (this.metodos = res));
  }

  saveMetodo(): void {
    if (this.edit && this.metodoActual.id) {
      this.metodoPagoService
        .update(this.metodoActual.id, this.metodoActual)
        .subscribe(() => {
          this.resetForm();
          this.getMetodos();
        });
    } else {
      this.metodoPagoService.create(this.metodoActual).subscribe(() => {
        this.resetForm();
        this.getMetodos();
      });
    }
  }

  editMetodo(m: MetodoPago): void {
    this.metodoActual = { ...m };
    this.edit = true;
  }

  deleteMetodo(id: number): void {
    if (confirm('¿Eliminar este método de pago?')) {
      this.metodoPagoService.delete(id).subscribe(() => this.getMetodos());
    }
  }

  resetForm(): void {
    this.metodoActual = this.nuevoMetodo();
    this.edit = false;
  }
}
