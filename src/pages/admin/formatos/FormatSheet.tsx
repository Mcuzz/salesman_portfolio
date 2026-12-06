import type { ReactNode } from "react";

const mark = (side: "left" | "right"): React.CSSProperties => ({
  position: "absolute", top: "139.7mm", [side]: "5mm", width: "5mm",
  borderTop: "0.1mm solid #000",
});

export function FormatSheet({ top, bottom }: { top?: ReactNode; bottom?: ReactNode }) {
  return (
    <section style={{ position: "relative", width: "215.9mm", height: "279.4mm", background: "#fff", breakAfter: "page" }}>
      <div style={{ height: "139.7mm" }}>{top}</div>
      <div style={{ height: "139.7mm" }}>{bottom}</div>
      <i style={mark("left")} />
      <i style={mark("right")} />
    </section>
  );
}