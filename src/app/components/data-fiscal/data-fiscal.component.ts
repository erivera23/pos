import { Component, OnInit } from '@angular/core';
import { InformacionFiscal } from '../../models/informacionfiscal.model';
import { InfoFiscalService } from '../../services/info-fiscal.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-fiscal',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './data-fiscal.component.html',
  styleUrl: './data-fiscal.component.css'
})
export class DataFiscalComponent implements OnInit {
  infoFiscal: InformacionFiscal = this.nuevaInfoFiscal();
  edit = false;

  constructor(private service: InfoFiscalService) {}

  ngOnInit(): void {
    this.service.get().subscribe((res) => {
      if (res && res.id) {
        this.infoFiscal = res;
        this.edit = true;
      }
    });
  }

  saveInfo() {
    if (this.edit && this.infoFiscal.id) {
      this.service.update(this.infoFiscal.id, this.infoFiscal).subscribe(() => {
        alert('Información actualizada correctamente');
      });
    } else {
      this.service.create(this.infoFiscal).subscribe(() => {
        alert('Información guardada correctamente');
        this.edit = true;
      });
    }
  }

  private nuevaInfoFiscal(): InformacionFiscal {
    return {
      rtn: '',
      nombre_legal: '',
      nombre_comercial: '',
      direccion_fiscal: '',
      telefono: '',
      correo: '',
      regimen: '',
      obligado_factura_electronica: false,
      cai: '',
      prefijo: '',
      rango_inicial: 1,
      rango_final: 99999999,
      ultimo_numero_utilizado: 0,
      fecha_autorizacion: '',
      fecha_vencimiento: ''
    };
  }

}
