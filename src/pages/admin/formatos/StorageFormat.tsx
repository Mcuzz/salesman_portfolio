import type { StorageFormatData } from "@/pages/admin/formatos/types";
import { fmtFecha } from "@/pages/admin/formatos/types";
import { ArrowNE, PlusMark } from "@/pages/admin/formatos/icons";

const display = { fontFamily: "var(--font-display, 'Courier New', monospace)" };
const line = "0.2mm solid #8a8a8a";
const row: React.CSSProperties = {
  borderBottom: line,
  padding: "1.6mm 0",
  lineHeight: 1.25,
};

export function StorageFormat({ d }: { d: StorageFormatData }) {
  return (
    <div
      style={{
        width: "215.9mm",
        height: "139.7mm",
        boxSizing: "border-box",
        padding: "14mm 14mm 12mm",
        display: "flex",
        flexDirection: "column",
        background: "#fff",
        color: "#000",
        fontSize: "3.5mm",
        fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
      }}
    >
      <div style={{ ...row, display: "flex", justifyContent: "space-between" }}>
        <span>Formato de almacenamiento de proyectos</span>
        <span>{fmtFecha(d.fecha)}</span>
      </div>
      <div
        style={{
          ...row,
          display: "flex",
          alignItems: "baseline",
          gap: "0.2em",
        }}
      >
        <PlusMark />
        <span>MODULOS HQ</span>
      </div>{" "}
      <div
        style={{
          ...row,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span>Tipo de proyecto: {d.tipoProyecto}</span>
        {d.iconoTipo && (
          <img
            src={d.iconoTipo}
            alt=""
            style={{ height: "6mm", maxWidth: "18mm", objectFit: "contain" }}
          />
        )}
      </div>
      {/* Título / logo / etapa / código */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "7mm 36mm 30mm 1fr auto",
          alignItems: "center",
          padding: "5mm 0 3mm",
        }}
      >
        <span>
          <PlusMark />
        </span>
        <span>{d.titulo}</span>
        <span>
          {d.logoProyecto && (
            <img
              src={d.logoProyecto}
              alt=""
              style={{ height: "6mm", maxWidth: "30mm", objectFit: "contain" }}
            />
          )}
        </span>
        <span>{d.etapa}</span>
        <span
          style={{
            ...display,
            fontSize: "11mm",
            lineHeight: 1,
            textTransform: "lowercase",
          }}
        >
          {d.codigo}
        </span>
      </div>
      <div
        style={{
          borderBottom: line,
          fontSize: "2mm",
          textTransform: "uppercase",
          padding: "0 0 0.6mm",
        }}
      >
        — {d.estado}
      </div>
      <div style={row}>Proyectista(s): {d.proyectistas}</div>
      <div style={row}>Papel utilizado: {d.papel}</div>
      <div style={{ ...row, whiteSpace: "pre-wrap" }}>
        Medidas de planos: {d.medidas}
      </div>
      <div style={{ ...row, borderBottom: "none" }}>NOM: {d.nom}</div>
      {/* Notas */}
      <div
        style={{
          marginTop: "auto",
          borderTop: line,
          minHeight: "28mm",
          paddingTop: "1.6mm",
        }}
      >
        {/* Fila de encabezado: NOTAS a la izquierda, logo a la derecha */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span>
            NOTAS <ArrowNE style={{ marginLeft: "0.3em" }} />
          </span>{" "}
          <img
            src="/images/MODULOS.svg"
            alt="+MODULOS Arquitectos"
            style={{ height: "6.5mm", width: "auto", filter: "invert(1)" }}
          />
        </div>
        {/* Texto de notas: ocupa todo el ancho, debajo del logo */}
        <div
          style={{
            width: "100%",
            whiteSpace: "pre-wrap",
            fontSize: "3mm",
            marginTop: "1mm",
          }}
        >
          {d.notas}
        </div>
      </div>
    </div>
  );
}
