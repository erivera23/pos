import { Component, OnInit } from '@angular/core';
import { Cliente } from '../../models/cliente.model';
import { ClienteService } from '../../services/cliente.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './clientes.component.html',
  styleUrl: './clientes.component.css'
})
export class ClientesComponent {
  clientes: Cliente[] = [];
  clienteActual: Cliente = this.nuevoCliente();
  edit = false;

  constructor(private clienteService: ClienteService){}

  ngOnInit(): void {
    this.getClientes();
  }

  private nuevoCliente(): Cliente {
    return {
      nombre: '',
      telefono: '',
      direccion: '',
      id_fiscal: '',
      correo: '',
    };
  }

  getClientes(): void {
    this.clienteService.getAll().subscribe((res) => {
      this.clientes = res;
    });
  }

  saveCliente(): void {
    if (this.edit && this.clienteActual.id) {
      this.clienteService.updateCliente(this.clienteActual.id, this.clienteActual).subscribe(() => {
        this.resetForm();
        this.getClientes();
      });
    } else {
      this.clienteService.createCliente(this.clienteActual).subscribe(() => {
        this.resetForm();
        this.getClientes();
      });
    }
  }

  updateCliente(cliente: Cliente): void {
    this.clienteActual = { ...cliente };
    this.edit = true;
  }

  deleteCliente(id: number): void {
    if (confirm('¿Estás seguro de eliminar este cliente?')) {
      this.clienteService.deleteCliente(id).subscribe(() => this.getClientes());
    }
  }

  resetForm(): void {
    this.clienteActual = this.nuevoCliente();
    this.edit = false;
  }

}
