/**
 * Compartir un sello: una imagen con el sello y el texto, con la hoja de compartir del móvil.
 * Donde no se pueden compartir ficheros, solo el texto; y donde no hay hoja de compartir, se
 * copia el texto al portapapeles.
 */

export type ShareResult = 'shared' | 'copied' | 'cancelled' | 'failed';

/** La dirección de la app, sin la ruta de dentro (#/leccion/…). */
export const appUrl = () => window.location.href.split('#')[0];

/** La imagen para compartir: el sello sobre papel, con un título y una línea debajo. */
export async function stampImage(svg: SVGSVGElement, title: string, line: string, colors: { paper: string; ink: string; muted: string }): Promise<Blob | null> {
  const SIZE = 1080;
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('width', '640');
  clone.setAttribute('height', '640');
  clone.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(clone)], { type: 'image/svg+xml' }));
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const canvas = document.createElement('canvas');
    canvas.width = SIZE;
    canvas.height = SIZE;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.fillStyle = colors.paper;
    ctx.fillRect(0, 0, SIZE, SIZE);
    ctx.drawImage(img, (SIZE - 640) / 2, 90, 640, 640);
    ctx.textAlign = 'center';
    ctx.fillStyle = colors.ink;
    ctx.font = '700 60px system-ui, -apple-system, sans-serif';
    ctx.fillText(title, SIZE / 2, 860, SIZE - 120);
    ctx.fillStyle = colors.muted;
    ctx.font = '40px system-ui, -apple-system, sans-serif';
    ctx.fillText(line, SIZE / 2, 930, SIZE - 120);
    return await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function share(data: { title: string; text: string; image?: Blob | null }): Promise<ShareResult> {
  const url = appUrl();
  const file = data.image ? new File([data.image], 'tourplay-sello.png', { type: 'image/png' }) : null;
  const attempts: ShareData[] = [
    ...(file ? [{ title: data.title, text: `${data.text} ${url}`, files: [file] }] : []),
    { title: data.title, text: data.text, url },
  ];
  if (navigator.share) {
    for (const d of attempts) {
      if (navigator.canShare && !navigator.canShare(d)) continue;
      try {
        await navigator.share(d);
        return 'shared';
      } catch (e) {
        if (e instanceof DOMException && e.name === 'AbortError') return 'cancelled';
        // Otro error (p. ej. no deja compartir ficheros): se prueba la forma siguiente.
      }
    }
  }
  try {
    await navigator.clipboard.writeText(`${data.text} ${url}`);
    return 'copied';
  } catch {
    return 'failed';
  }
}
