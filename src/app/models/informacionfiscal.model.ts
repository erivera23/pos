export interface InformacionFiscal {
  id?: number;
  rtn: string;
  nombre_legal: string;
  nombre_comercial?: string;
  direccion_fiscal: string;
  telefono?: string;
  correo?: string;
  regimen?: string;
  obligado_factura_electronica: boolean;
  cai: string;
  prefijo: string;
  rango_inicial: number;
  rango_final: number;
  ultimo_numero_utilizado: number;
  fecha_autorizacion: string; // YYYY-MM-DD
  fecha_vencimiento: string; // YYYY-MM-DD
}
