export type StorageFormatData = {
    id: string;            // id del documento (luego, de la BD)
    fecha: string;         // yyyy-mm-dd
    tipoProyecto: string;
    titulo: string;
    logoProyecto?: string; // dataURL
    iconoTipo?: string;    // dataURL
    etapa: string;
    codigo: string;        // "T5-P1"
    estado: string;        // "RESULTADO NEUTRO"
    proyectistas: string;
    papel: string;
    medidas: string;
    nom: string;
    notas: string;
};

export const emptyStorage = (): StorageFormatData => ({
    id: globalThis.crypto?.randomUUID?.() ?? String(Date.now()), fecha: "",
    tipoProyecto: "",
    titulo: "",
    etapa: "",
    codigo: "",
    estado: "",
    proyectistas: "",
    papel: "",
    medidas: "",
    nom: "",
    notas: "",
});

export const fmtFecha = (iso: string) => {
    if (!iso) return "XX/XX/20XX";
    const [y, m, d] = iso.split("-");
    return `${d}/${m}/${y}`;
};

export type DeliveryFormatData = {
  id: string;
  fecha: string;
  direccion: string;       // segundo renglón (sin etiqueta)
  tipoProyecto: string;
  titulo: string;
  logoProyecto?: string;   // dataURL
  iconoTipo?: string;      // dataURL
  etapa: string;
  codigo: string;          // "T5-P1"
  proyectistas: string;
  ubicacionIgual: boolean; // true = "Ubicación del proyecto" usa la dirección de arriba
  ubicacion: string;
  nom: string;
  notas: string;
};

export const emptyDelivery = (): DeliveryFormatData => ({
  id: globalThis.crypto?.randomUUID?.() ?? String(Date.now()),
  fecha: "",
  direccion: "",
  tipoProyecto: "",
  titulo: "",
  etapa: "",
  codigo: "",
  proyectistas: "",
  ubicacionIgual: true,
  ubicacion: "",
  nom: "",
  notas: "",
});