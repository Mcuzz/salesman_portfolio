const readDataUrl = (f: File) =>
  new Promise<string>((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result as string);
    r.onerror = rej;
    r.readAsDataURL(f);
  });

export async function resizedDataUrl(file: File, maxW: number, maxH: number) {
  if (file.type === "image/svg+xml") return readDataUrl(file);
  const bmp = await createImageBitmap(file);
  const s = Math.min(maxW / bmp.width, maxH / bmp.height, 1);
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * s);
  c.height = Math.round(bmp.height * s);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL("image/webp", 0.9); // conserva transparencia
}