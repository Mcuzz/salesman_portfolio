import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const formatos = [
  { label: "Entrega de proyectos", href: "/admin/formatos/entrega" },
  { label: "Almacenamiento de proyectos", href: "/admin/formatos/almacenamiento" },
];

export default function NavbarFormatosMenu() {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = () => {
      setOpen(false);
      setSub(false);
    };
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label="Herramientas"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => {
          setOpen((o) => !o);
          setSub(false);
        }}
        className="flex h-5 w-5 items-center justify-center border border-black/30 text-[10px] leading-none text-[#999999] transition-colors hover:border-black hover:text-black"
      >
        <span className={`transition-transform ${open ? "rotate-180" : ""}`}>▾</span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute left-0 top-full z-[70] mt-4 w-56 border border-black bg-white text-[13px] uppercase tracking-[0.07em]"
        >
          <button
            type="button"
            role="menuitem"
            aria-expanded={sub}
            onClick={() => setSub((s) => !s)}
            className="flex w-full items-center justify-between px-4 py-3 text-left text-black hover:bg-black hover:text-white"
          >
            <span>Formatos</span>
            <span>{sub ? "←" : "→"}</span>
          </button>

          {sub && (
            <div
              role="menu"
              className="border-t border-black sm:absolute sm:-top-px sm:left-full sm:w-max sm:border sm:bg-white"
            >
              {formatos.map((f) => (
                <Link
                  key={f.href}
                  href={f.href}
                  role="menuitem"
                  onClick={() => {
                    setOpen(false);
                    setSub(false);
                  }}
                  className="block whitespace-nowrap px-4 py-3 text-black hover:bg-black hover:text-white"
                >
                  {f.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}