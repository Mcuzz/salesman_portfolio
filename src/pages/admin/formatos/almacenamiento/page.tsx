"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { StorageFormat } from "@/pages/admin/formatos/StorageFormat";
import { FormatSheet } from "@/pages/admin/formatos/FormatSheet";
import { emptyStorage, type StorageFormatData } from "@/pages/admin/formatos/types";
import { formatosRepo } from "@/pages/admin/formatos/repo";
import { resizedDataUrl } from "@/pages/admin/formatos/image";

const PX_W = 816, PX_H = 528; // 215.9 x 139.7 mm a 96 dpi

function ScaledPreview({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.6);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / PX_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ width: "100%", height: PX_H * scale }}>
      <div style={{ transform: `scale(${scale})`, transformOrigin: "top left", width: "215.9mm", boxShadow: "0 0 0 1px #ddd" }}>
        {children}
      </div>
    </div>
  );
}

const Field = ({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) => (
  <label className="block space-y-1">
    <span className="text-xs uppercase tracking-wide text-neutral-400">{label}</span>
    {children}
    {hint && <span className="block text-[11px] text-neutral-500">{hint}</span>}
  </label>
);
const inputCls = "w-full bg-transparent border border-neutral-700 px-3 py-2 text-sm outline-none focus:border-white";

export default function StoragePage() {
  const [d, setD] = useState<StorageFormatData>(emptyStorage);
  const [dup, setDup] = useState(false);
  const [saved, setSaved] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setD((p) => ({ ...p, fecha: new Date().toLocaleDateString("en-CA") })); // fecha local yyyy-mm-dd
  }, []);

  const set = (k: keyof StorageFormatData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setSaved(false);
      setD({ ...d, [k]: e.target.value });
    };

  const onImg = (k: "logoProyecto" | "iconoTipo", w: number, h: number) =>
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files?.[0];
      if (f) { setSaved(false); setD({ ...d, [k]: await resizedDataUrl(f, w, h) }); }
    };

  const save = async () => { await formatosRepo.save(d); setSaved(true); };

  return (
    <div className="flex min-h-screen flex-col text-white">
      <div className="grid flex-1 grid-cols-1 lg:grid-cols-[minmax(320px,2fr)_3fr]">
        {/* Formulario */}
        <div className="space-y-4 overflow-y-auto border-r border-neutral-800 p-6 lg:max-h-[calc(100vh-4rem)]">
          <h1 className="text-lg">Formato de almacenamiento de proyectos</h1>
          <Field label="Fecha"><input type="date" className={inputCls} value={d.fecha} onChange={set("fecha")} /></Field>
          <Field label="Tipo de proyecto"><input className={inputCls} value={d.tipoProyecto} onChange={set("tipoProyecto")} /></Field>
          <Field label="Icono del tipo (opcional)" hint="PNG transparente o SVG · 540 × 180 px (3:1)">
            <input type="file" accept="image/png,image/svg+xml,image/webp" onChange={onImg("iconoTipo", 540, 180)} />
          </Field>
          <Field label="Título del proyecto"><input className={inputCls} value={d.titulo} onChange={set("titulo")} /></Field>
          <Field label="Logo del proyecto" hint="PNG transparente o SVG · ideal 1200 × 240 px (5:1), mínimo 720 × 144">
            <input type="file" accept="image/png,image/svg+xml,image/webp" onChange={onImg("logoProyecto", 1200, 240)} />
          </Field>
          <Field label="Etapa del proyecto"><input className={inputCls} value={d.etapa} onChange={set("etapa")} /></Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="ID del proyecto"><input className={inputCls} value={d.codigo} onChange={set("codigo")} placeholder="T5-P1" /></Field>
            <Field label="Estado"><input className={inputCls} value={d.estado} onChange={set("estado")} placeholder="En proceso" /></Field>
          </div>
          <Field label="Proyectista(s)"><input className={inputCls} value={d.proyectistas} onChange={set("proyectistas")} /></Field>
          <Field label="Papel utilizado"><input className={inputCls} value={d.papel} onChange={set("papel")} /></Field>
          <Field label="Medidas de planos"><textarea rows={2} className={inputCls} value={d.medidas} onChange={set("medidas")} /></Field>
          <Field label="NOM"><input className={inputCls} value={d.nom} onChange={set("nom")} /></Field>
          <Field label="Notas"><textarea rows={4} className={inputCls} value={d.notas} onChange={set("notas")} /></Field>
        </div>

        {/* Vista previa */}
        <div className="bg-neutral-900 p-6">
          <p className="mb-3 text-xs uppercase tracking-wide text-neutral-400">Vista previa · media hoja carta</p>
          <ScaledPreview><StorageFormat d={d} /></ScaledPreview>
        </div>
      </div>

      {/* Barra inferior */}
      <div className="flex items-center justify-end gap-3 border-t border-neutral-800 p-4">
        <label className="mr-auto flex items-center gap-2 text-sm text-neutral-400">
          <input type="checkbox" checked={dup} onChange={(e) => setDup(e.target.checked)} />
          Duplicar en la otra mitad al imprimir
        </label>
        {saved && <span className="text-sm text-neutral-400">Guardado</span>}
        <button onClick={save} className="border border-white px-5 py-2 text-sm hover:bg-white hover:text-black">Save</button>
        <button onClick={() => window.print()} className="bg-white px-5 py-2 text-sm text-black">Print</button>
      </div>

      {/* Hoja oculta que sólo se ve al imprimir */}
      {mounted && createPortal(
        <div className="print-root">
          <FormatSheet top={<StorageFormat d={d} />} bottom={dup ? <StorageFormat d={d} /> : null} />
        </div>,
        document.body,
      )}
    </div>
  );
}