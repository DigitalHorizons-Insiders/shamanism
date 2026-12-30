type Rgb = [number, number, number];

export interface AccentColors {
  /** The colour as chosen in the editor, for text on white */
  accent: string;
  /** Lightened until readable on the dark banner */
  onDark: string;
  /** Darkened until white text on it is readable */
  box: string;
}

const MIN_CONTRAST = 4.5; // WCAG AA
const WHITE: Rgb = [255, 255, 255];
// Typical banner background: a dark photo under the purple overlay
const BANNER: Rgb = [51, 30, 67];

const parseColor = (value: string): Rgb | null => {
  const hex = value.match(/^#([0-9a-f]{6}|[0-9a-f]{3})$/i)?.[1];
  if (hex) {
    const full = hex.length === 3 ? hex.replace(/./g, "$&$&") : hex;
    return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16)) as Rgb;
  }
  const rgb = value.match(/^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/i);
  return rgb ? [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])] : null;
};

const luminance = (rgb: Rgb) => {
  const [r, g, b] = rgb.map((channel) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const contrast = (a: Rgb, b: Rgb) => {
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
  while (contrast(result, background) < MIN_CONTRAST && l > 0 && l < 1) {
    l = Math.min(1, Math.max(0, l + step));
    result = fromHsl([h, s, l]);
  }
  return result;
};

const toCss = (rgb: Rgb) => `rgb(${rgb.join(", ")})`;

/** First real colour (not black, white or grey) used for text in the article */
export const getAccentColors = (html?: string | null): AccentColors | null => {
  const matches = (html || "").matchAll(
    /(?:^|[;"'\s])color:\s*(#[0-9a-f]{3,6}\b|rgba?\([^)]*\))/gi
  );
  for (const match of Array.from(matches)) {
    const color = parseColor(match[1]);
    if (!color || Math.max(...color) - Math.min(...color) < 30) continue;
    return {
      accent: toCss(color),
      onDark: toCss(makeReadable(color, BANNER, 0.02)),
      box: toCss(makeReadable(color, WHITE, -0.02)),
    };
  }
  return null;
};
