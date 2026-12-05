"use client";

/**
 * Genera una imagen 1080×1920 lista para compartir en historias de Instagram.
 * Dibuja en canvas con las fuentes de la marca; `finale` dibuja la versión
 * de Navidad del día 24.
 */

const W = 1080;
const H = 1920;

export type StoryData = {
  day: number;
  title: string;
  verseText: string;
  verseRef: string;
  readCount: number;
  finale?: boolean;
};

/** PRNG con semilla fija para que las estrellas sean estables. */
function mulberry32(seed: number) {
  return function random() {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function familyOf(cssVar: string): string {
  const value = getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim();
  return value || "Georgia, serif";
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
      if (lines.length === maxLines) break;
    }
  }
  if (lines.length < maxLines && current) lines.push(current);
  if (lines.length === maxLines && words.join(" ") !== lines.join(" ")) {
    // La promesa quedó recortada: cerrar el final con puntos suspensivas.
    lines[maxLines - 1] = lines[maxLines - 1].replace(/[,;:.]?\s*$/, "…");
  }
  return lines;
}

export async function generateStoryImage(data: StoryData): Promise<Blob> {
  await document.fonts.ready;
  const display = familyOf("--font-cormorant");
  const body = familyOf("--font-lora");

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas no disponible");

  // --- Cielo ---
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#090f28");
  sky.addColorStop(0.55, "#04061a");
  sky.addColorStop(1, "#02041a");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const halo = ctx.createRadialGradient(W / 2, H * 0.42, 60, W / 2, H * 0.42, 760);
  halo.addColorStop(0, "rgba(46,58,118,0.35)");
  halo.addColorStop(1, "rgba(46,58,118,0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, W, H);

  // --- Estrellas ---
  const rand = mulberry32(1909 + data.day);
  for (let i = 0; i < 90; i++) {
    const x = rand() * W;
    const y = rand() * H * 0.75;
    const r = 0.8 + rand() * 2.2;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = rand() < 0.25 ? `rgba(240,211,138,${0.3 + rand() * 0.5})` : `rgba(246,239,221,${0.2 + rand() * 0.55})`;
    ctx.fill();
  }

  const center = (text: string, y: number, font: string, color: string, letterSpace = 0) => {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    if (letterSpace > 0 && "letterSpacing" in ctx) {
      (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${letterSpace}px`;
    }
    ctx.fillText(text, W / 2, y);
    if (letterSpace > 0 && "letterSpacing" in ctx) {
      (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "0px";
    }
  };

  // --- Cabecera ---
  center("ADVIENTO CON LUCAS", 150, `500 34px ${body}`, "#f0d38a", 12);

  // Estrella de cuatro puntas
  const starY = data.finale ? 300 : 270;
  ctx.save();
  ctx.translate(W / 2, starY);
  ctx.fillStyle = "#f7e3ae";
  ctx.shadowColor = "rgba(240,211,138,0.8)";
  ctx.shadowBlur = 42;
  ctx.beginPath();
  const s = 46;
  ctx.moveTo(0, -s);
  ctx.lineTo(s * 0.28, -s * 0.28);
  ctx.lineTo(s, 0);
  ctx.lineTo(s * 0.28, s * 0.28);
  ctx.lineTo(0, s);
  ctx.lineTo(-s * 0.28, s * 0.28);
  ctx.lineTo(-s, 0);
  ctx.lineTo(-s * 0.28, -s * 0.28);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // --- Titular ---
  if (data.finale) {
    center("¡Feliz", 470, `600 170px ${display}`, "#faf0d2");
    center("Navidad!", 620, `600 170px ${display}`, "#faf0d2");
    center("El Salvador ha nacido — y vive.", 760, `italic 500 52px ${display}`, "#c3cade");
  } else {
    center("DÍA " + data.day, 460, `600 190px ${display}`, "#faf0d2");
    center("DE 24 · " + data.day + " DE DICIEMBRE", 610, `500 36px ${body}`, "#f0d38a", 10);
    center("Lucas " + data.day + " · " + data.title, 700, `italic 500 54px ${display}`, "#c3cade");
  }

  // --- Versículo ---
  ctx.font = `italic 500 50px ${display}`;
  const verseLines = wrapText(ctx, `“${data.verseText.trim().replace(/[,;]$/, "")}”`, 830, 8);
  let vy = data.finale ? 950 : 850;
  for (const line of verseLines) {
    center(line, vy, `italic 500 50px ${display}`, "#f6efdd");
    vy += 76;
  }
  center(data.verseRef.toUpperCase(), vy + 28, `500 30px ${body}`, "#e6bc61", 8);

  // --- Progreso ---
  const barY = 1560;
  const barW = 720;
  const barX = (W - barW) / 2;
  const total = 24;
  const fillW = Math.max(6, (barW * data.readCount) / total);
  const fillRoundRect = (x: number, y: number, w: number, h: number, r: number) => {
    ctx.beginPath();
    if (typeof ctx.roundRect === "function") {
      ctx.roundRect(x, y, w, h, r);
    } else {
      ctx.rect(x, y, w, h);
    }
    ctx.fill();
  };
  ctx.fillStyle = "rgba(255,255,255,0.10)";
  fillRoundRect(barX, barY, barW, 16, 8);
  const barGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
  barGrad.addColorStop(0, "#b07f2a");
  barGrad.addColorStop(1, "#f0d38a");
  ctx.fillStyle = barGrad;
  fillRoundRect(barX, barY, fillW, 16, 8);
  const label = data.finale
    ? "Camino a Belén completado"
    : `${data.readCount} de ${total} capítulos leídos`;
  center(label, barY + 70, `500 36px ${body}`, "#9fa8c9", 4);

  // --- Pie ---
  center("Acompáñame en el camino a Navidad ✦", 1760, `italic 500 40px ${display}`, "#c3cade");

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("No se pudo generar la imagen"));
    }, "image/png");
  });
}

export async function generateStoryDataUrl(data: StoryData): Promise<string> {
  const blob = await generateStoryImage(data);
  return URL.createObjectURL(blob);
}

/**
 * Comparte la imagen: con Web Share API de archivos en móvil (permite
 * elegirla directo a la historia de Instagram) o descargándola en escritorio.
 * Devuelve "shared", "cancelled" (el usuario cerró el diálogo) o "downloaded".
 */
export async function shareStoryImage(data: StoryData): Promise<"shared" | "cancelled" | "downloaded"> {
  const blob = await generateStoryImage(data);
  const file = new File([blob], `adviento-lucas-dia-${data.day}.png`, { type: "image/png" });
  const text = data.finale
    ? "¡Feliz Navidad! Caminé el Evangelio de Lucas este adviento ✨"
    : `Estoy leyendo el Evangelio de Lucas este adviento: día ${data.day} de 24 ✨`;

  const nav = navigator as Navigator & {
    canShare?: (data: { files?: File[] }) => boolean;
  };
  if (nav.share && nav.canShare?.({ files: [file] })) {
    try {
      await nav.share({ files: [file], text, title: "Adviento con Lucas" });
      return "shared";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return "cancelled";
      // Otros errores del share sheet caen a descarga.
    }
  }

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = file.name;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
  return "downloaded";
}
