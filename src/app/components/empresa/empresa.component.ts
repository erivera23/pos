import { Component, OnInit } from '@angular/core';
import { EmpresaService, Empresa } from '../../services/empresa.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-empresa',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './empresa.component.html',
  styleUrl: './empresa.component.css'
})
export class EmpresaComponent implements OnInit {
  empresa: Empresa = {
    nombre: '',
    telefono: '',
    direccion: '',
    logo: '',
  };

  empresaId: number | null = null;
  selectedFile: File | null = null;

  constructor(private empresaService: EmpresaService){}

  ngOnInit(): void {
    this.cargarEmpresa();
  }

  cargarEmpresa(): void {
    this.empresaService.get().subscribe((res) => {
      if (res) {
        this.empresa = res;
        this.empresaId = res.id || null;
        console.log(this.empresaId);
      }
    });
  }

  onFileChange(event: any): void {
  if (event.target.files.length > 0) {
    this.selectedFile = event.target.files[0];
  }
}

logoUrl(): string {
  if (!this.empresa.logo) return '';
  return `http://localhost:3000/${this.empresa.logo}`;
}

  save(): void {
  const formData = new FormData();
  formData.append('nombre', this.empresa.nombre);
  formData.append('telefono', this.empresa.telefono);
  formData.append('direccion', this.empresa.direccion);

  if (this.selectedFile) {
    formData.append('logo', this.selectedFile);
  }

  if (this.empresaId) {
    this.empresaService.updateWithFile(this.empresaId, formData).subscribe(() => {
      alert('Datos actualizados');
      this.cargarEmpresa();
    });
  } else {
    this.empresaService.createWithFile(formData).subscribe((res) => {
      this.empresaId = res.id;
      alert('Empresa creada');
      this.cargarEmpresa();
    });
  }
}

}
