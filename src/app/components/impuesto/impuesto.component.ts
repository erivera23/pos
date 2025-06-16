import { Component, OnInit } from '@angular/core';
import { Impuesto } from '../../models/impuesto.model';
import { ImpuestoService } from '../../services/impuesto.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-impuesto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './impuesto.component.html',
  styleUrl: './impuesto.component.css'
})
export class ImpuestoComponent implements OnInit {
  impuestos: Impuesto[] = [];
  impuestoActual: Impuesto = { nombre: '', porcentaje: 0 };
  edit = false;

  constructor(private impuestoService: ImpuestoService) {}

  ngOnInit() {
    this.cargarImpuestos();
  }

  cargarImpuestos() {
    this.impuestoService.getImpuestos().subscribe((res) => this.impuestos = res);
  }

  saveImpuesto(): void {
    if (this.edit && this.impuestoActual.id) {
      this.impuestoService.updateImpuesto(this.impuestoActual.id, this.impuestoActual).subscribe({
    next: () => {
      this.cargarImpuestos();
      this.resetForm();
    },
    error: (err) => {
      console.error('❌ Error al actualizar categoría:', err);
    }
    });
    } else {
      this.impuestoService.createImpuesto(this.impuestoActual).subscribe(() => {
        this.resetForm();
        this.cargarImpuestos();
      });
    }
  }

  updateImpuesto(impuesto: Impuesto) {
    this.impuestoActual = { ...impuesto };
    this.edit = true;
  }

  deleteImpuesto(id: number) {
    if (confirm('¿Seguro que querés eliminar este impuesto?')) {
      this.impuestoService.deleteImpuesto(id).subscribe(() => {
        this.impuestos = this.impuestos.filter(i => i.id !== id);
      });
    }
  }

  resetForm() {
    this.impuestoActual = { nombre: '', porcentaje: 0};
    this.edit = false;
  }
}
