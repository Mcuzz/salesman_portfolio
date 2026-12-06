// Iconos del formato. Ambos miden exactamente la altura de las mayúsculas
// (0.716em en Helvetica) y comparten el mismo grosor de línea.
const CAP = "0.716em";
const STROKE = 1.4; // grosor en unidades del viewBox (10 = altura de mayúscula)

const base: React.CSSProperties = {
  display: "inline-block",
  height: CAP,
  width: CAP,
  verticalAlign: "baseline",
  flexShrink: 0,
};

// Flecha ↗ : dos brazos del mismo largo (arriba y a la derecha) + diagonal
export function ArrowNE({ style }: { style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 10 10"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={STROKE}
      strokeLinecap="butt"
      strokeLinejoin="miter"
      style={{ ...base, ...style }}
    >
      <path d={`M0 ${STROKE / 2} H${10 - STROKE / 2} V10`} />
      <path d="M-0.5 10.5 L10.5 -0.5" />
    </svg>
  );
}

// Cruz + : brazos del mismo largo que la altura de las mayúsculas
export function PlusMark({ style }: { style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 10 10"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={STROKE}
      strokeLinecap="butt"
      style={{ ...base, ...style }}
    >
      <path d="M5 0 V10 M0 5 H10" />
    </svg>
  );
}