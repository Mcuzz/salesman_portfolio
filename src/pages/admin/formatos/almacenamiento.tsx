import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { StorageFormat } from "@/pages/admin/formatos/StorageFormat";
import { FormatSheet } from "@/pages/admin/formatos/FormatSheet";
import { emptyStorage, type StorageFormatData } from "@/pages/admin/formatos/types";
import { formatosRepo } from "@/pages/admin/formatos/repo";
import { resizedDataUrl } from "@/pages/admin/formatos/image";

const PX_W = 816;
const PX_H = 528;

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
      <div style={{ transform: `scale(${scale})`, transformOrigin: "top left", width: "215.9mm", boxShadow: "0 0 0 1px #d4d4d4" }}>
        {children}
      </div>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-[11px] uppercase tracking-[0.07em] text-[#999999]">{label}</span>
      {children}
      {hint && <span className="block text-[11px] text-[#999999]">{hint}</span>}
    </label>
  );
}

const inputCls = "w-full border border-black/30 bg-white px-3 py-2 text-sm outline-none focus:border-black";

export default function AlmacenamientoPage() {
  const [a, setA] = useState<StorageFormatData>(emptyStorage); // mitad de arriba
  const [b, setB] = useState<StorageFormatData>(emptyStorage); // mitad de abajo
  const [active, setActive] = useState<"a" | "b">("a");
  const [dup, setDup] = useState(false);
  const [second, setSecond] = useState(false);
  const [saved, setSaved] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const hoy = new Date().toLocaleDateString("en-CA");
    setA((p) => ({ ...p, fecha: hoy }));
    setB((p) => ({ ...p, fecha: hoy }));
  }, []);

  // Formato que se está editando ahora mismo
  const d = active === "a" ? a : b;
  const setD = active === "a" ? setA : setB;

  // "Duplicar" y "Agregar otra hoja" son excluyentes
  const toggleDup = (v: boolean) => {
    setDup(v);
    if (v) { setSecond(false); setActive("a"); }
  };
  const toggleSecond = (v: boolean) => {
    setSecond(v);
    if (v) setDup(false);
    else setActive("a");
  };

  const set = (k: keyof StorageFormatData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setSaved(false);
    setD((p) => ({ ...p, [k]: e.target.value }));
  };

  const onImg = (k: "logoProyecto" | "iconoTipo", w: number, h: number) => async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = await resizedDataUrl(f, w, h);
    setSaved(false);
    setD((p) => ({ ...p, [k]: url }));
  };

  const save = async () => {
    await formatosRepo.save(a);
    if (second) await formatosRepo.save(b);
    setSaved(true);
  };

  return (
    <div className="flex flex-col">
      <div className="grid grid-cols-1 lg:h-[calc(100vh-6rem-4.5rem)] lg:grid-cols-[minmax(320px,2fr)_3fr]">
        <div key={active} className="space-y-4 overflow-y-auto border-r border-black/15 p-6">
          <h1 className="text-lg">Formato de almacenamiento de proyectos</h1>
          {second && (
            <div className="flex border border-black/30 text-sm">
              {(["a", "b"] as const).map((k) => {
                const doc = k === "a" ? a : b;
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setActive(k)}
                    className={`flex-1 truncate px-3 py-2 text-left ${active === k ? "bg-black text-white" : "hover:bg-black/5"}`}
                  >
                    {k === "a" ? "Arriba" : "Abajo"} · {doc.titulo || "sin título"}
                  </button>
                );
              })}
            </div>
          )}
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

        <div className="overflow-y-auto bg-neutral-100 p-6">
          <p className="mb-3 text-[11px] uppercase tracking-[0.07em] text-[#999999]">
            {second ? "Vista previa · hoja carta completa" : "Vista previa · media hoja carta"}
          </p>
          {second ? (
            <div className="mx-auto max-w-[540px] space-y-3">
              {(["a", "b"] as const).map((k) => (
                <div
                  key={k}
                  onClick={() => setActive(k)}
                  className={`cursor-pointer outline outline-2 outline-offset-2 ${active === k ? "outline-black" : "outline-transparent"}`}
                >
                  <ScaledPreview><StorageFormat d={k === "a" ? a : b} /></ScaledPreview>
                </div>
              ))}
            </div>
          ) : (
            <ScaledPreview><StorageFormat d={a} /></ScaledPreview>
          )}
        </div>
      </div>

      <div className="flex h-[4.5rem] items-center justify-end gap-3 border-t border-black/15 px-6">
        <div className="mr-auto flex items-center gap-6 text-sm text-[#999999]">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={dup} onChange={(e) => toggleDup(e.target.checked)} />
            Duplicar hoja
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={second} onChange={(e) => toggleSecond(e.target.checked)} />
            Agregar otra hoja
          </label>
        </div>
        {saved && <span className="text-sm text-[#999999]">Guardado</span>}
        <button type="button" onClick={save} className="border border-black px-5 py-2 text-sm hover:bg-black hover:text-white">Save</button>
        <button type="button" onClick={() => window.print()} className="bg-black px-5 py-2 text-sm text-white">Print</button>
      </div>

      {mounted && createPortal(
        <div className="print-root">
          <FormatSheet
            top={<StorageFormat d={a} />}
            bottom={dup ? <StorageFormat d={a} /> : second ? <StorageFormat d={b} /> : null}
          />
        </div>,
        document.body,
      )}
    </div>
  );
}