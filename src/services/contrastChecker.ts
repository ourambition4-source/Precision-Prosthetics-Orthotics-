export interface RgbColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

export interface ContrastAuditItem {
  id: string;
  selector: string;
  elementTag: string;
  textSnippet: string;
  textColor: string;
  textColorHex: string;
  backgroundColor: string;
  backgroundColorHex: string;
  contrastRatio: number;
  formattedRatio: string;
  fontSizePx: number;
  fontWeight: string;
  isLargeText: boolean;
  requiredRatio: number;
  passesAA: boolean;
  passesAAA: boolean;
  wcagStatus: 'AAA' | 'AA' | 'FAIL';
  location: 'navigation' | 'header' | 'hero' | 'body' | 'footer' | 'modal' | 'quick-bar';
  recommendation: string;
  suggestedColor: string;
}

export interface ContrastScanSummary {
  timestamp: string;
  totalTextNodesScanned: number;
  compliantCount: number;
  nonCompliantCount: number;
  passRatePercentage: number;
  averageContrastRatio: number;
  largeTextCount: number;
  normalTextCount: number;
  items: ContrastAuditItem[];
  failingItems: ContrastAuditItem[];
}

/**
 * Parses RGB / RGBA computed color strings into an RgbColor object
 */
export function parseColor(colorStr: string): RgbColor {
  if (!colorStr || colorStr === 'transparent') {
    return { r: 255, g: 255, b: 255, a: 0 };
  }

  // Handle rgb(r, g, b) or rgba(r, g, b, a)
  const match = colorStr.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
  if (match) {
    return {
      r: parseInt(match[1], 10),
      g: parseInt(match[2], 10),
      b: parseInt(match[3], 10),
      a: match[4] !== undefined ? parseFloat(match[4]) : 1
    };
  }

  // Fallback to canvas parser for named colors or hex strings
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = colorStr;
      ctx.fillRect(0, 0, 1, 1);
      const data = ctx.getImageData(0, 0, 1, 1).data;
      return {
        r: data[0],
        g: data[1],
        b: data[2],
        a: data[3] / 255
      };
    }
  } catch (e) {
    // ignore
  }

  return { r: 255, g: 255, b: 255, a: 1 };
}

/**
 * Converts RGB numbers to #RRGGBB hex format
 */
export function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

/**
 * Alpha composites foreground color over background color
 */
export function compositeColors(fg: RgbColor, bg: RgbColor): RgbColor {
  const alpha = fg.a;
  return {
    r: Math.round(fg.r * alpha + bg.r * (1 - alpha)),
    g: Math.round(fg.g * alpha + bg.g * (1 - alpha)),
    b: Math.round(fg.b * alpha + bg.b * (1 - alpha)),
    a: 1
  };
}

/**
 * Calculates W3C relative luminance from sRGB channel
 */
function channelToLinear(channel: number): number {
  const s = channel / 255;
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

export function getRelativeLuminance(color: RgbColor): number {
  const r = channelToLinear(color.r);
  const g = channelToLinear(color.g);
  const b = channelToLinear(color.b);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Calculates WCAG 2.1 contrast ratio between two colors (ranging from 1 to 21)
 */
export function calculateContrastRatio(c1: RgbColor, c2: RgbColor): number {
  const l1 = getRelativeLuminance(c1);
  const l2 = getRelativeLuminance(c2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  const ratio = (lighter + 0.05) / (darker + 0.05);
  return Math.round(ratio * 100) / 100;
}

/**
 * Finds the effective visible background color by traversing the parent hierarchy
 */
function getEffectiveBackgroundColor(el: HTMLElement): RgbColor {
  let current: HTMLElement | null = el;
  const layers: RgbColor[] = [];

  while (current && current !== document.documentElement) {
    const style = window.getComputedStyle(current);
    const bg = parseColor(style.backgroundColor);
    if (bg.a > 0) {
      layers.push(bg);
      if (bg.a >= 0.99) break; // Fully opaque layer found
    }
    current = current.parentElement;
  }

  // Base background (standard page default: #F6F5F1 or #FFFFFF)
  let effective: RgbColor = { r: 246, g: 245, b: 241, a: 1 };

  // Composite layers bottom-up
  for (let i = layers.length - 1; i >= 0; i--) {
    effective = compositeColors(layers[i], effective);
  }

  return effective;
}

/**
 * Computes location tag based on ancestry
 */
function getElementLocation(el: HTMLElement): ContrastAuditItem['location'] {
  if (el.closest('nav') || el.closest('[role="navigation"]')) return 'navigation';
  if (el.closest('header')) return 'header';
  if (el.closest('footer')) return 'footer';
  if (el.closest('[role="dialog"]') || el.closest('.modal')) return 'modal';
  if (el.closest('#hero') || el.closest('[data-hero]')) return 'hero';
  if (el.closest('aside') || el.closest('.quick-bar')) return 'quick-bar';
  return 'body';
}

/**
 * Generates selector
 */
function getElementSelector(el: HTMLElement): string {
  if (el.id) return `#${el.id}`;
  const tag = el.tagName.toLowerCase();
  const classes = Array.from(el.classList).slice(0, 2).join('.');
  return classes ? `${tag}.${classes}` : tag;
}

/**
 * Generates an accessible suggested color that meets or exceeds target contrast ratio
 */
function generateSuggestedCompliantColor(fg: RgbColor, bg: RgbColor, targetRatio: number): string {
  const bgLum = getRelativeLuminance(bg);
  const shouldDarken = bgLum > 0.4;

  let best = fg;
  let currentRatio = calculateContrastRatio(fg, bg);

  if (currentRatio >= targetRatio) {
    return rgbToHex(fg.r, fg.g, fg.b);
  }

  for (let step = 1; step <= 255; step += 5) {
    const factor = shouldDarken ? Math.max(0, 1 - step / 255) : Math.min(2, 1 + step / 255);
    const candidate: RgbColor = {
      r: shouldDarken ? Math.floor(fg.r * factor) : Math.min(255, Math.floor(fg.r + (255 - fg.r) * (step / 255))),
      g: shouldDarken ? Math.floor(fg.g * factor) : Math.min(255, Math.floor(fg.g + (255 - fg.g) * (step / 255))),
      b: shouldDarken ? Math.floor(fg.b * factor) : Math.min(255, Math.floor(fg.b + (255 - fg.b) * (step / 255))),
      a: 1
    };

    const ratio = calculateContrastRatio(candidate, bg);
    if (ratio >= targetRatio) {
      return rgbToHex(candidate.r, candidate.g, candidate.b);
    }
    best = candidate;
  }

  // Fallback to high-contrast black or white
  return shouldDarken ? '#102A34' : '#FFFFFF';
}

/**
 * Scans all visible text nodes across the webpage and validates their WCAG AA/AAA contrast ratios
 */
export function scanPageContrast(): ContrastScanSummary {
  const textElements: ContrastAuditItem[] = [];
  const drawerRoot = document.querySelector('[aria-labelledby="aria-validator-title"]');

  // Query candidate text-bearing elements
  const candidates = Array.from(document.querySelectorAll<HTMLElement>(
    'h1, h2, h3, h4, h5, h6, p, span, a, button, label, li, td, th, blockquote, dt, dd, strong, b, em'
  ));

  const seenTexts = new Set<string>();

  candidates.forEach((el, index) => {
    // Exclude elements inside the validator drawer itself
    if (drawerRoot && drawerRoot.contains(el)) return;

    // Filter out hidden or collapsed elements
    const style = window.getComputedStyle(el);
    if (
      style.display === 'none' ||
      style.visibility === 'hidden' ||
      parseFloat(style.opacity || '1') < 0.1
    ) {
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    // Direct text content (only inspect elements that have their own non-empty text)
    let directText = '';
    el.childNodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        directText += node.textContent || '';
      }
    });

    // If no direct text, check if innerText is concise
    const textSnippet = (directText.trim() || el.innerText?.trim() || '').replace(/\s+/g, ' ');
    if (!textSnippet || textSnippet.length < 2) return;

    // Filter out huge parent blocks if their children are already scanned
    if (el.children.length > 2 && directText.trim().length === 0) return;

    // Avoid duplicate reporting of same snippet at same position
    const key = `${textSnippet.slice(0, 30)}_${Math.round(rect.top)}_${Math.round(rect.left)}`;
    if (seenTexts.has(key)) return;
    seenTexts.add(key);

    const fgColorRaw = parseColor(style.color);
    const bgColorEffective = getEffectiveBackgroundColor(el);

    // Composite text color over background if text has alpha
    const fgColorComposite = compositeColors(fgColorRaw, bgColorEffective);

    const fontSizePx = parseFloat(style.fontSize) || 16;
    const fontWeight = style.fontWeight || '400';
    const isBold = parseInt(fontWeight, 10) >= 700 || fontWeight === 'bold' || fontWeight === 'bolder';

    // Large text is defined as >= 24px (18pt) or >= 18.66px (14pt) bold
    const isLargeText = fontSizePx >= 24 || (fontSizePx >= 18.66 && isBold);
    const requiredRatio = isLargeText ? 3.0 : 4.5;
    const requiredRatioAAA = isLargeText ? 4.5 : 7.0;

    const ratio = calculateContrastRatio(fgColorComposite, bgColorEffective);
    const passesAA = ratio >= requiredRatio;
    const passesAAA = ratio >= requiredRatioAAA;

    const wcagStatus: ContrastAuditItem['wcagStatus'] = passesAAA ? 'AAA' : passesAA ? 'AA' : 'FAIL';
    const textColorHex = rgbToHex(fgColorComposite.r, fgColorComposite.g, fgColorComposite.b);
    const backgroundColorHex = rgbToHex(bgColorEffective.r, bgColorEffective.g, bgColorEffective.b);

    const id = el.id || `contrast-node-${index}`;
    const location = getElementLocation(el);
    const selector = getElementSelector(el);

    const suggestedColor = !passesAA
      ? generateSuggestedCompliantColor(fgColorComposite, bgColorEffective, requiredRatio)
      : textColorHex;

    const recommendation = !passesAA
      ? `Current ratio ${ratio}:1 is below WCAG AA required ${requiredRatio}:1 for ${isLargeText ? 'large' : 'normal'} text. Adjust text color to ${suggestedColor} to achieve compliant contrast.`
      : passesAAA
      ? `Exceeds WCAG AAA standard with excellent ${ratio}:1 contrast ratio.`
      : `Meets WCAG AA standard with ${ratio}:1 contrast ratio (target: ${requiredRatio}:1).`;

    textElements.push({
      id,
      selector,
      elementTag: el.tagName.toLowerCase(),
      textSnippet: textSnippet.slice(0, 80),
      textColor: style.color,
      textColorHex,
      backgroundColor: `rgb(${bgColorEffective.r}, ${bgColorEffective.g}, ${bgColorEffective.b})`,
      backgroundColorHex,
      contrastRatio: ratio,
      formattedRatio: `${ratio}:1`,
      fontSizePx: Math.round(fontSizePx * 10) / 10,
      fontWeight,
      isLargeText,
      requiredRatio,
      passesAA,
      passesAAA,
      wcagStatus,
      location,
      recommendation,
      suggestedColor
    });
  });

  const totalScanned = textElements.length;
  const compliant = textElements.filter(t => t.passesAA).length;
  const failing = textElements.filter(t => !t.passesAA);
  const largeCount = textElements.filter(t => t.isLargeText).length;
  const normalCount = totalScanned - largeCount;

  const passRate = totalScanned > 0 ? Math.round((compliant / totalScanned) * 100) : 100;
  const avgRatio = totalScanned > 0
    ? Math.round((textElements.reduce((acc, t) => acc + t.contrastRatio, 0) / totalScanned) * 10) / 10
    : 21;

  return {
    timestamp: new Date().toISOString(),
    totalTextNodesScanned: totalScanned,
    compliantCount: compliant,
    nonCompliantCount: failing.length,
    passRatePercentage: passRate,
    averageContrastRatio: avgRatio,
    largeTextCount: largeCount,
    normalTextCount: normalCount,
    items: textElements,
    failingItems: failing
  };
}

/**
 * Highlights all non-compliant text nodes across the live DOM with distinct indicators
 */
export function highlightAllNonCompliantNodes(failingItems: ContrastAuditItem[]): number {
  clearContrastHighlights();
  let count = 0;

  failingItems.forEach((item) => {
    try {
      const el = document.querySelector<HTMLElement>(item.selector);
      if (el) {
        el.classList.add('contrast-fail-highlight');
        el.setAttribute('data-contrast-fail', 'true');
        el.setAttribute('title', `WCAG AA Contrast Issue: ${item.formattedRatio} (Requires ${item.requiredRatio}:1). Suggested color: ${item.suggestedColor}`);
        count++;
      }
    } catch (e) {
      // ignore invalid selector
    }
  });

  return count;
}

/**
 * Highlights a single specific node for inspection and scrolls it smoothly into view
 */
export function highlightSingleContrastNode(selector: string): boolean {
  clearSingleContrastHighlight();

  try {
    const el = document.querySelector<HTMLElement>(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('contrast-inspect-focus');
      el.setAttribute('data-contrast-focus', 'true');

      setTimeout(() => {
        el.classList.remove('contrast-inspect-focus');
        el.removeAttribute('data-contrast-focus');
      }, 5000);
      return true;
    }
  } catch (e) {
    console.warn('Could not inspect selector:', selector);
  }
  return false;
}

/**
 * Clears any single element contrast focus
 */
export function clearSingleContrastHighlight(): void {
  document.querySelectorAll('[data-contrast-focus="true"]').forEach((el) => {
    el.classList.remove('contrast-inspect-focus');
    el.removeAttribute('data-contrast-focus');
  });
}

/**
 * Clears all contrast highlights from the page
 */
export function clearContrastHighlights(): void {
  document.querySelectorAll('[data-contrast-fail="true"]').forEach((el) => {
    el.classList.remove('contrast-fail-highlight');
    el.removeAttribute('data-contrast-fail');
    el.removeAttribute('title');
  });
  clearSingleContrastHighlight();
}
