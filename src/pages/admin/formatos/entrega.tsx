import { useState } from "react";
import { createPortal } from "react-dom";
import { DeliveryFormat } from "@/pages/admin/formatos/DeliveryFormat";
import { FormatSheet } from "@/pages/admin/formatos/FormatSheet";
import { emptyDelivery, type DeliveryFormatData } from "@/pages/admin/formatos/types";
import { deliveryRepo } from "@/pages/admin/formatos/repo";
import { resizedDataUrl } from "@/pages/admin/formatos/image";
import { useFormatPair } from "@/pages/admin/formatos/useFormatPair";
import { ActionBar, Field, PairPreview, PairTabs, inputCls } from "@/pages/admin/formatos/ui";

export default function EntregaPage() {
  const { a, b, d, setD, active, setActive, dup, second, toggleDup, toggleSecond, mounted } =
    useFormatPair<DeliveryFormatData>(emptyDelivery);
  const [saved, setSaved] = useState(false);

  const set = (k: keyof DeliveryFormatData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
    await deliveryRepo.save(a);
    if (second) await deliveryRepo.save(b);
    setSaved(true);
  };

  return (
    <div className="flex flex-col">
      <div className="grid grid-cols-1 lg:h-[calc(100vh-6rem-4.5rem)] lg:grid-cols-[minmax(320px,2fr)_3fr]">
        <div key={active} className="space-y-4 overflow-y-auto border-r border-black/15 p-6">
          <h1 className="text-lg">Formato de entrega de proyectos</h1>
          {second && <PairTabs active={active} setActive={setActive} titles={[a.titulo, b.titulo]} />}

          <Field label="Fecha"><input type="date" className={inputCls} value={d.fecha} onChange={set("fecha")} /></Field>
          <Field label="Ubicación / dirección (segundo renglón)"><input className={inputCls} value={d.direccion} onChange={set("direccion")} /></Field>
          <Field label="Tipo de proyecto"><input className={inputCls} value={d.tipoProyecto} onChange={set("tipoProyecto")} /></Field>
          <Field label="Icono del tipo (opcional)" hint="PNG transparente o SVG · 540 × 180 px (3:1)">
            <input type="file" accept="image/png,image/svg+xml,image/webp" onChange={onImg("iconoTipo", 540, 180)} />
          </Field>
          <Field label="Título del proyecto"><input className={inputCls} value={d.titulo} onChange={set("titulo")} /></Field>
          <Field label="Logo del proyecto" hint="PNG transparente o SVG · ideal 1200 × 240 px (5:1), mínimo 720 × 144">
            <input type="file" accept="image/png,image/svg+xml,image/webp" onChange={onImg("logoProyecto", 1200, 240)} />
          </Field>
          <Field label="Etapa del proyecto"><input className={inputCls} value={d.etapa} onChange={set("etapa")} /></Field>
          <Field label="ID del proyecto"><input className={inputCls} value={d.codigo} onChange={set("codigo")} placeholder="T5-P1" /></Field>
          <Field label="Proyectista(s)"><input className={inputCls} value={d.proyectistas} onChange={set("proyectistas")} /></Field>

          <div className="space-y-2">
            <Field label="Ubicación del proyecto">
              <input
                className={`${inputCls} disabled:bg-neutral-100 disabled:text-[#999999]`}
                value={d.ubicacionIgual ? d.direccion : d.ubicacion}
                onChange={set("ubicacion")}
                disabled={d.ubicacionIgual}
              />
            </Field>
            <label className="flex items-center gap-2 text-xs text-[#999999]">
              <input
                type="checkbox"
                checked={d.ubicacionIgual}
                onChange={(e) => {
                  setSaved(false);
                  setD((p) => ({ ...p, ubicacionIgual: e.target.checked }));
                }}
              />
              Igual a la dirección del segundo renglón
            </label>
          </div>

          <Field label="NOM"><input className={inputCls} value={d.nom} onChange={set("nom")} /></Field>
          <Field label="Notas"><textarea rows={4} className={inputCls} value={d.notas} onChange={set("notas")} /></Field>
        </div>

        <PairPreview
          second={second}
          active={active}
          setActive={setActive}
          a={<DeliveryFormat d={a} />}
          b={<DeliveryFormat d={b} />}
        />
      </div>

      <ActionBar dup={dup} second={second} saved={saved} toggleDup={toggleDup} toggleSecond={toggleSecond} onSave={save} />

      {mounted && createPortal(
        <div className="print-root">
          <FormatSheet
            top={<DeliveryFormat d={a} />}
            bottom={dup ? <DeliveryFormat d={a} /> : second ? <DeliveryFormat d={b} /> : null}
          />
        </div>,
        document.body,
      )}
    </div>
  );
}