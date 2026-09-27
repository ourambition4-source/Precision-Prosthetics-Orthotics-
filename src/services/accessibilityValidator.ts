export interface AriaValidationIssue {
  id: string;
  type: 'error' | 'warning' | 'info';
  rule: string;
  elementTag: string;
  elementId?: string;
  elementText: string;
  accessibleName: string;
  location: 'navigation' | 'header' | 'hero' | 'body' | 'footer' | 'modal' | 'quick-bar';
  message: string;
  recommendation: string;
  selector: string;
  targetSize?: { width: number; height: number };
  attributes: Record<string, string>;
}

export interface ValidationSummary {
  timestamp: string;
  totalElementsScanned: number;
  totalNavigationElements: number;
  totalButtons: number;
  compliantCount: number;
  warningCount: number;
  errorCount: number;
  scorePercentage: number;
  wcagLevel: 'AAA' | 'AA' | 'A' | 'Non-Compliant';
  issues: AriaValidationIssue[];
  auditedElements: {
    id: string;
    tag: string;
    role: string;
    accessibleName: string;
    ariaLabel?: string;
    ariaExpanded?: string;
    ariaCurrent?: string;
    ariaHasPopup?: string;
    location: string;
    isCompliant: boolean;
    screenReaderSpeech: string;
  }[];
}

/**
 * Computes an element's accessible name following the W3C AccName algorithm
 */
function getAccessibleName(el: HTMLElement): string {
  // 1. aria-labelledby
  const labelledBy = el.getAttribute('aria-labelledby');
  if (labelledBy) {
    const labelEl = document.getElementById(labelledBy);
    if (labelEl && labelEl.textContent?.trim()) {
      return labelEl.textContent.trim();
    }
  }

  // 2. aria-label
  const ariaLabel = el.getAttribute('aria-label');
  if (ariaLabel && ariaLabel.trim()) {
    return ariaLabel.trim();
  }

  // 3. For images/buttons with title or alt
  if (el.tagName === 'INPUT' && (el as HTMLInputElement).value) {
    return (el as HTMLInputElement).value.trim();
  }
  const alt = el.getAttribute('alt');
  if (alt && alt.trim()) return alt.trim();

  const title = el.getAttribute('title');
  if (title && title.trim()) return title.trim();

  // 4. Inner text content (excluding aria-hidden children)
  let text = '';
  el.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      text += node.textContent || '';
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const elem = node as HTMLElement;
      if (elem.getAttribute('aria-hidden') !== 'true') {
        text += elem.innerText || elem.textContent || '';
      }
    }
  });

  return text.replace(/\s+/g, ' ').trim();
}

/**
 * Determines page location context for element
 */
function getElementLocation(el: HTMLElement): AriaValidationIssue['location'] {
  if (el.closest('nav') || el.closest('[role="navigation"]')) return 'navigation';
  if (el.closest('header')) return 'header';
  if (el.closest('footer')) return 'footer';
  if (el.closest('[role="dialog"]') || el.closest('.modal')) return 'modal';
  if (el.closest('#hero') || el.closest('[data-hero]')) return 'hero';
  if (el.closest('aside') || el.closest('.quick-bar')) return 'quick-bar';
  return 'body';
}

/**
 * Generates a unique CSS selector for highlighting element
 */
function getElementSelector(el: HTMLElement): string {
  if (el.id) return `#${el.id}`;
  const tag = el.tagName.toLowerCase();
  const classes = Array.from(el.classList).slice(0, 2).join('.');
  return classes ? `${tag}.${classes}` : tag;
}

/**
 * Validates ARIA attributes across all navigation items and buttons
 */
export function validateAriaCompliance(): ValidationSummary {
  const issues: AriaValidationIssue[] = [];
  const auditedElements: ValidationSummary['auditedElements'] = [];

  // Query all interactive buttons, links, and navigation items
  const selector = [
    'button',
    'a[href]',
    '[role="button"]',
    '[role="link"]',
    '[role="tab"]',
    'nav a',
    'nav button',
    'summary',
    'input[type="button"]',
    'input[type="submit"]'
  ].join(', ');

  const elements = Array.from(document.querySelectorAll<HTMLElement>(selector));
  const seenElements = new Set<HTMLElement>();

  let totalButtons = 0;
  let totalNavElements = 0;

  elements.forEach((el, index) => {
    // Avoid duplicates
    if (seenElements.has(el)) return;
    seenElements.add(el);

    // Skip hidden elements that are not in viewport
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') return;

    const isButton = el.tagName === 'BUTTON' || el.getAttribute('role') === 'button';
    const isNav = el.closest('nav') !== null || el.getAttribute('role') === 'navigation';

    if (isButton) totalButtons++;
    if (isNav) totalNavElements++;

    const location = getElementLocation(el);
    const accessibleName = getAccessibleName(el);
    const ariaLabel = el.getAttribute('aria-label') || undefined;
    const ariaExpanded = el.getAttribute('aria-expanded') || undefined;
    const ariaCurrent = el.getAttribute('aria-current') || undefined;
    const ariaHasPopup = el.getAttribute('aria-haspopup') || undefined;
    const role = el.getAttribute('role') || (el.tagName === 'BUTTON' ? 'button' : el.tagName === 'A' ? 'link' : 'generic');
    const elementText = el.innerText?.trim().slice(0, 60) || '';
    const elemId = el.id || `interactive-el-${index}`;

    // Collect attributes
    const attributes: Record<string, string> = {};
    Array.from(el.attributes).forEach(attr => {
      if (attr.name.startsWith('aria-') || ['role', 'id', 'href', 'title'].includes(attr.name)) {
        attributes[attr.name] = attr.value;
      }
    });

    const rect = el.getBoundingClientRect();
    const targetSize = {
      width: Math.round(rect.width),
      height: Math.round(rect.height)
    };

    let hasError = false;
    let hasWarning = false;

    // Rule 1: Accessible Name (WCAG 4.1.2 Name, Role, Value)
    if (!accessibleName) {
      hasError = true;
      issues.push({
        id: `err-name-${elemId}`,
        type: 'error',
        rule: 'WCAG 4.1.2: Empty Accessible Name',
        elementTag: el.tagName.toLowerCase(),
        elementId: el.id,
        elementText: elementText || '[Empty Content]',
        accessibleName: '',
        location,
        selector: getElementSelector(el),
        targetSize,
        attributes,
        message: `Interactive ${el.tagName.toLowerCase()} has no accessible name for screen readers.`,
        recommendation: `Add a concise aria-label attribute explaining the clinical action (e.g. aria-label="Book Consultation").`
      });
    } else if (['button', 'click here', 'link', 'more', 'view'].includes(accessibleName.toLowerCase())) {
      hasWarning = true;
      issues.push({
        id: `warn-generic-${elemId}`,
        type: 'warning',
        rule: 'WCAG 2.4.4: Non-Descriptive Link/Button Purpose',
        elementTag: el.tagName.toLowerCase(),
        elementId: el.id,
        elementText,
        accessibleName,
        location,
        selector: getElementSelector(el),
        targetSize,
        attributes,
        message: `Accessible name "${accessibleName}" is generic and does not disclose specific clinical context.`,
        recommendation: `Provide context-specific label such as "View Carbon AFO Specifications" or "Contact Greater Noida Clinic".`
      });
    }

    // Rule 2: Unannounced Expandable Controls (WCAG 4.1.2)
    const hasDropdownOrDrawer = el.getAttribute('aria-controls') || el.classList.contains('menu-toggle') || el.id.includes('toggle') || el.id.includes('menu');
    if (hasDropdownOrDrawer && ariaExpanded === undefined && !el.getAttribute('href')) {
      hasWarning = true;
      issues.push({
        id: `warn-expanded-${elemId}`,
        type: 'warning',
        rule: 'WCAG 4.1.2: Missing aria-expanded State',
        elementTag: el.tagName.toLowerCase(),
        elementId: el.id,
        elementText,
        accessibleName,
        location,
        selector: getElementSelector(el),
        targetSize,
        attributes,
        message: `Control toggles a menu or drawer but omits aria-expanded="true/false".`,
        recommendation: `Bind aria-expanded to the open/closed state so screen readers announce expansion status.`
      });
    }

    // Rule 3: Clinical Minimum Touch Target (WCAG 2.5.5 / 2.5.8 Target Size)
    // Patients with upper-limb difference, hand tremors, or pediatric braces require min 44x44px or 24x24px with inline exception
    if (targetSize.width > 0 && targetSize.height > 0 && (targetSize.width < 24 || targetSize.height < 24)) {
      hasWarning = true;
      issues.push({
        id: `warn-target-${elemId}`,
        type: 'warning',
        rule: 'WCAG 2.5.8: Clinical Target Size Below Standard',
        elementTag: el.tagName.toLowerCase(),
        elementId: el.id,
        elementText,
        accessibleName,
        location,
        selector: getElementSelector(el),
        targetSize,
        attributes,
        message: `Interactive target is ${targetSize.width}×${targetSize.height}px, below the recommended clinical ergonomic size.`,
        recommendation: `Increase padding to at least 44×44px to accommodate users using prosthetic terminal devices or assistive pointers.`
      });
    }

    // Rule 4: Decorative SVG icons should have aria-hidden="true"
    const svgs = el.querySelectorAll('svg');
    svgs.forEach((svg) => {
      if (!svg.getAttribute('aria-hidden') && !svg.getAttribute('aria-label') && !svg.querySelector('title')) {
        hasWarning = true;
        issues.push({
          id: `warn-svg-${elemId}`,
          type: 'warning',
          rule: 'WCAG 1.1.1: Non-Text Content (Expose or Hide SVG)',
          elementTag: 'svg',
          elementId: el.id,
          elementText: 'Child SVG icon',
          accessibleName,
          location,
          selector: getElementSelector(el),
          attributes,
          message: `SVG icon inside ${accessibleName} lacks aria-hidden="true".`,
          recommendation: `Add aria-hidden="true" to decorative icons so screen readers announce only the primary label.`
        });
      }
    });

    // Screen reader speech simulator formulation
    let screenReaderSpeech = `${accessibleName}, ${role}`;
    if (ariaCurrent === 'page') screenReaderSpeech += ', current page';
    if (ariaExpanded !== undefined) screenReaderSpeech += `, ${ariaExpanded === 'true' ? 'expanded' : 'collapsed'}`;
    if (ariaHasPopup) screenReaderSpeech += `, popup ${ariaHasPopup}`;

    auditedElements.push({
      id: elemId,
      tag: el.tagName.toLowerCase(),
      role,
      accessibleName: accessibleName || '[UNNAMED ELEMENT]',
      ariaLabel,
      ariaExpanded,
      ariaCurrent,
      ariaHasPopup,
      location,
      isCompliant: !hasError,
      screenReaderSpeech
    });
  });

  const totalScanned = auditedElements.length;
  const errorCount = issues.filter(i => i.type === 'error').length;
  const warningCount = issues.filter(i => i.type === 'warning').length;
  const compliantCount = auditedElements.filter(e => e.isCompliant).length;

  // Calculate clinical accessibility score (0 - 100%)
  const score = totalScanned > 0
    ? Math.max(0, Math.min(100, Math.round(((totalScanned - (errorCount * 2) - (warningCount * 0.5)) / totalScanned) * 100)))
    : 100;

  let wcagLevel: ValidationSummary['wcagLevel'] = 'Non-Compliant';
  if (errorCount === 0 && warningCount === 0) wcagLevel = 'AAA';
  else if (errorCount === 0) wcagLevel = 'AA';
  else if (errorCount <= 2) wcagLevel = 'A';

  return {
    timestamp: new Date().toISOString(),
    totalElementsScanned: totalScanned,
    totalNavigationElements: totalNavElements,
    totalButtons: totalButtons,
    compliantCount,
    warningCount,
    errorCount,
    scorePercentage: score,
    wcagLevel,
    issues,
    auditedElements
  };
}
