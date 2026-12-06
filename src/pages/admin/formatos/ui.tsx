import { useEffect, useRef, useState, type ReactNode } from "react";

const PX_W = 816; // 215.9 mm a 96 dpi
const PX_H = 528; // 139.7 mm a 96 dpi

export const inputCls =
  "w-full border border-black/30 bg-white px-3 py-2 text-sm outline-none focus:border-black";

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-[11px] uppercase tracking-[0.07em] text-[#999999]">{label}</span>
      {children}
      {hint && <span className="block text-[11px] text-[#999999]">{hint}</span>}
    </label>
  );
}

export function ScaledPreview({ children }: { children: ReactNode }) {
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

type Which = "a" | "b";

// Pestañas Arriba / Abajo (sólo cuando "Agregar otra hoja" está activo)
export function PairTabs({ active, setActive, titles }: { active: Which; setActive: (k: Which) => void; titles: [string, string] }) {
  return (
    <div className="flex border border-black/30 text-sm">
      {(["a", "b"] as const).map((k, i) => (
        <button
          key={k}
          type="button"
          onClick={() => setActive(k)}
          className={`flex-1 truncate px-3 py-2 text-left ${active === k ? "bg-black text-white" : "hover:bg-black/5"}`}
        >
          {k === "a" ? "Arriba" : "Abajo"} · {titles[i] || "sin título"}
        </button>
      ))}
    </div>
  );
}

// Panel derecho: una mitad o la hoja completa con los dos formatos
export function PairPreview({ second, active, setActive, a, b }: { second: boolean; active: Which; setActive: (k: Which) => void; a: ReactNode; b: ReactNode }) {
  return (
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
              <ScaledPreview>{k === "a" ? a : b}</ScaledPreview>
            </div>
          ))}
        </div>
      ) : (
        <ScaledPreview>{a}</ScaledPreview>
      )}
    </div>
  );
}

// Barra inferior: checks + Save + Print
export function ActionBar(props: {
  dup: boolean; second: boolean; saved: boolean;
  toggleDup: (v: boolean) => void; toggleSecond: (v: boolean) => void;
  onSave: () => void;
}) {
  return (
    <div className="flex h-[4.5rem] items-center justify-end gap-3 border-t border-black/15 px-6">
      <div className="mr-auto flex items-center gap-6 text-sm text-[#999999]">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={props.dup} onChange={(e) => props.toggleDup(e.target.checked)} />
          Duplicar hoja
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={props.second} onChange={(e) => props.toggleSecond(e.target.checked)} />
          Agregar otra hoja
        </label>
      </div>
      {props.saved && <span className="text-sm text-[#999999]">Guardado</span>}
      <button type="button" onClick={props.onSave} className="border border-black px-5 py-2 text-sm hover:bg-black hover:text-white">Save</button>
      <button type="button" onClick={() => window.print()} className="bg-black px-5 py-2 text-sm text-white">Print</button>
    </div>
  );
}