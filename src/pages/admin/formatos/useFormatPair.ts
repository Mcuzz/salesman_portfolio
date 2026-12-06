import { useEffect, useState } from "react";

// Estado compartido por los editores: formato A (arriba), B (abajo),
// cuál se edita, y los checks "Duplicar hoja" / "Agregar otra hoja".
export function useFormatPair<T extends { fecha: string }>(make: () => T) {
  const [a, setA] = useState<T>(make);
  const [b, setB] = useState<T>(make);
  const [active, setActive] = useState<"a" | "b">("a");
  const [dup, setDup] = useState(false);
  const [second, setSecond] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const hoy = new Date().toLocaleDateString("en-CA");
    setA((p) => ({ ...p, fecha: hoy }));
    setB((p) => ({ ...p, fecha: hoy }));
  }, []);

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

  return { a, b, d, setD, active, setActive, dup, second, toggleDup, toggleSecond, mounted };
}