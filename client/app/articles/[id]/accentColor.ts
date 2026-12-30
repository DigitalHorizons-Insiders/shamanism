type Rgb = [number, number, number];

export interface AccentColors {
  /** Lightened until readable on the dark banner */
  onDark: string;
  /** Darkened until readable on white, and as a background for white text */
  onLight: string;
}

const MIN_CONTRAST = 4.5; // WCAG AA
const WHITE: Rgb = [255, 255, 255];
// Typical banner background: a dark photo under the purple overlay
const BANNER: Rgb = [51, 30, 67];

/** Let the browser convert any CSS colour (hex, rgb, hsl, oklch, names) */
const parseColor = (value: string): Rgb | null => {
  if (/^(inherit|initial|unset|revert|currentcolor|var\()/i.test(value)) return null;
  if (!CSS.supports("color", value)) return null;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return null;
  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);
  const [r, g, b, alpha] = context.getImageData(0, 0, 1, 1).data;
  return alpha === 255 ? [r, g, b] : null;
};

/**
 * The article's colour: the first data-color set in the editor, whatever it is.
 * Without one, the first inline text colour, preferring real colours because
 * pasted text often carries plain black or grey.
 */
const findArticleColor = (html: string): Rgb | null => {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const parseAll = (selector: string) =>
    Array.from(doc.querySelectorAll<HTMLElement>(selector))
      .map((el) => parseColor(el.style.color || el.dataset.color || ""))
      .filter((color): color is Rgb => color !== null);

  // On <mark>, data-color is the highlight colour rather than the text colour
  const [chosen] = parseAll("[data-color]:not(mark)");
  if (chosen) return chosen;

  const inline = parseAll('[style*="color"]:not(mark)');
  const isVivid = (color: Rgb) => Math.max(...color) - Math.min(...color) >= 30;
  return inline.find(isVivid) || inline[0] || null;
};

const luminance = (rgb: Rgb) => {
  const [r, g, b] = rgb.map((channel) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: Rgb, b: Rgb) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};

const toHsl = ([r, g, b]: Rgb): Rgb => {
  const [R, G, B] = [r / 255, g / 255, b / 255];
  const max = Math.max(R, G, B);
  const min = Math.min(R, G, B);
  const d = max - min;
  const l = (max + min) / 2;
  if (d === 0) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h =
    max === R ? ((G - B) / d + 6) % 6 : max === G ? (B - R) / d + 2 : (R - G) / d + 4;
  return [h * 60, s, l];
};

const fromHsl = ([h, s, l]: Rgb): Rgb => {
  const a = s * Math.min(l, 1 - l);
  const channel = (n: number) => {
    const k = (n + h / 30) % 12;
    return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
  };
  return [channel(0), channel(8), channel(4)];
};

/** Keep the hue, changing only lightness until it is readable on background */
const makeReadable = (color: Rgb, background: Rgb, step: number): Rgb => {
  const [h, s, start] = toHsl(color);
  let result = color;
  let l = start;
  while (contrast(result, background) < MIN_CONTRAST && (step > 0 ? l < 1 : l > 0)) {
    l = Math.min(1, Math.max(0, l + step));
    result = fromHsl([h, s, l]);
  }
  return result;
};

const toCss = (rgb: Rgb) => `rgb(${rgb.join(", ")})`;

/** Browser only: returns null during server rendering */
export const getAccentColors = (html?: string | null): AccentColors | null => {
  if (!html || typeof window === "undefined") return null;
  const color = findArticleColor(html);
  if (!color) return null;
  return {
    onDark: toCss(makeReadable(color, BANNER, 0.02)),
    onLight: toCss(makeReadable(color, WHITE, -0.02)),
  };
};
