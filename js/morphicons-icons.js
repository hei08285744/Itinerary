
import { canonicalD, createMorph } from 'https://cdn.jsdelivr.net/npm/morphicons@1.7.1/dist/dom.js';
import { svgToIcon } from 'https://cdn.jsdelivr.net/npm/morphicons@1.7.1/dist/adapters.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const ICONS = {
  'ai-planner-mark': 'Sparkles',
  'ai-json-file-icon': 'FileSpreadsheet',
  'ai-search-history-arrow': 'ChevronRight',
  'aitinerary-magic-icon': 'Sparkles',
  'cross-glyph': 'X',
  'flight-icon-glyph': 'Plane',
  'new-trip-plus': 'Plus',
  'opening-hours-icon': 'Clock',
  'profile-route-arrow': 'ArrowRight',
  'spot-route-arrow': 'ArrowRight',
  'today-weather-icon': 'Sun',
  'shopping-haul-item-image-placeholder': 'Image',
};
const GLYPH_SELECTORS = [
  ...Object.keys(ICONS).map((className) => `.${className}`),
  '#closeLegalPanel',
  '#closeAttachmentViewerBtn',
  '#todayWeatherIcon',
  '#openingHoursIcon',
  '.profile-qr-close .cross-glyph',
  '#showAitineraryBtn > span[aria-hidden="true"]:first-child',
  '#mapToggleLegendBtn .map-toggle-icon',
  '#currencySwapBtn',
  '.desktop-upgrade-heading > span[aria-hidden="true"]',
  '#hideAitineraryBtn .cross-glyph',
  '.info-toggle > summary',
  '.shopping-haul-quantity > button',
  '.activity-section-icon',
  '.emoji-picker-btn',
];
const EXCLUDED_SVG_SELECTOR = '#tripMap svg, .leaflet-container svg, .google-sign-in-mark, .reveal-btn svg, .item-footer-row svg';
const morphHandles = new WeakMap();
let observer;

function lucideShape(name) {
  const definition = window.lucide?.[name];
  return Array.isArray(definition) && Array.isArray(definition[2]) ? definition[2] : null;
}

function makeSvg(pathData, className = '') {
  const svg = document.createElementNS(SVG_NS, 'svg');
  const path = document.createElementNS(SVG_NS, 'path');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', '1em');
  svg.setAttribute('height', '1em');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  if (className) svg.setAttribute('class', className);
  path.setAttribute('d', pathData);
  svg.append(path);
  return svg;
}

function normalizeSvg(svg) {
  if (svg.matches(EXCLUDED_SVG_SELECTOR)) return;
  if (svg.closest('[data-morphicons-exclude]')) return;
  const existingPath = svg.querySelector(':scope > path');
  if (svg.dataset.morphiconsRendered && svg.children.length === 1 && existingPath) return;

  try {
    const source = svg.cloneNode(true);
    const rootStyle = source.style;
    rootStyle.removeProperty('fill');
    rootStyle.removeProperty('stroke');
    source.setAttribute('fill', 'none');
    source.setAttribute('stroke', 'currentColor');
    source.setAttribute('stroke-width', source.getAttribute('stroke-width') || '2');
    source.setAttribute('stroke-linecap', 'round');
    source.setAttribute('stroke-linejoin', 'round');
    source.querySelectorAll('*').forEach((node) => {
      node.removeAttribute('fill');
      node.removeAttribute('stroke');
      node.removeAttribute('style');
    });

    const shape = svgToIcon(source.outerHTML);
    const pathData = canonicalD(shape);
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', pathData);
    svg.replaceChildren(path);
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', source.getAttribute('stroke-width'));
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.dataset.morphiconsRendered = 'true';
  } catch (error) {
    console.warn('Morphicons skipped an unsupported SVG icon.', error);
  }
}

function iconNameForSlot(element) {
  if (element.id === 'todayWeatherIcon') {
    const state = element.dataset.morphiconsState || '';
    const value = element.textContent.trim();
    if (state === 'weather-rain') return 'CloudRain';
    if (state === 'weather-snow') return 'CloudSnow';
    if (state === 'weather-cloudy') return 'Cloud';
    if (value === '☂') return 'CloudRain';
    if (value === '❄') return 'CloudSnow';
    if (value === '☁') return 'Cloud';
    return 'Sun';
  }
  if (element.classList.contains('emoji-picker-btn')) {
    const reactionIcons = { '👋': 'Hand', '❤️': 'Heart', '👍': 'ThumbsUp', '😂': 'Laugh', '🎉': 'PartyPopper', '🔥': 'Flame' };
    return reactionIcons[element.textContent.trim()] || null;
  }
  for (const [className, name] of Object.entries(ICONS)) {
    if (element.classList.contains(className)) return name;
  }
  if (element.matches('.desktop-upgrade-heading > span[aria-hidden="true"]')) return 'Crown';
  if (element.matches('#hideAitineraryBtn .cross-glyph') || element.matches('.profile-qr-close .cross-glyph')) return 'X';
  if (element.matches('#showAitineraryBtn > span[aria-hidden="true"]:first-child')) return 'Sparkles';
  if (element.id === 'currencySwapBtn') return 'ArrowLeftRight';
  if (element.matches('.info-toggle > summary')) return element.parentElement.open ? 'ChevronDown' : 'ChevronRight';
  if (element.matches('.shopping-haul-quantity > button')) return element.textContent.trim() === '−' ? 'Minus' : 'Plus';
  if (element.matches('#mapToggleLegendBtn .map-toggle-icon')) return 'Compass';
  if (element.classList.contains('activity-section-icon') && element.textContent.trim() === '✦') return 'Sparkles';
  if (element.id === 'openingHoursIcon' || element.classList.contains('opening-hours-icon')) return 'Clock';
  if (element.id === 'closeLegalPanel' || element.id === 'closeAttachmentViewerBtn') return 'X';
  return null;
}

function renderGlyph(element, requestedName) {
  if (!(element instanceof Element)) return;
  if (element.matches('.info-toggle > summary')) {
    const existing = element.querySelector(':scope > .morphicons-summary-chevron');
    const host = existing || document.createElement('span');
    if (!existing) {
      host.setAttribute('aria-hidden', 'true');
      host.className = 'morphicons-summary-chevron';
      element.append(host);
    }
    const name = requestedName || iconNameForSlot(element);
    if (host.dataset.morphiconsName !== name) {
      const shape = lucideShape(name);
      if (shape) {
        const svg = makeSvg(canonicalD(shape));
        svg.dataset.morphiconsIcon = 'true';
        host.replaceChildren(svg);
        host.dataset.morphiconsName = name;
      }
    }
    return;
  }
  const name = requestedName || iconNameForSlot(element);
  if (!name) return;
  const existingIcon = element.querySelector(':scope > svg.morphicons-icon');
  if (element.dataset.morphiconsName === name && existingIcon) return;
  const shape = lucideShape(name);
  if (!shape) return;
  if (existingIcon && element.dataset.morphiconsName) {
    const path = existingIcon.querySelector(':scope > path');
    if (path) {
      let handle = morphHandles.get(path);
      if (!handle) {
        handle = createMorph(path, path.getAttribute('d'), { reducedMotion: 'user' });
        morphHandles.set(path, handle);
      }
      handle.morphTo(shape, 'snappy');
      element.dataset.morphiconsName = name;
      return;
    }
  }
  const svg = makeSvg(canonicalD(shape));
  svg.dataset.morphiconsName = name;
  svg.classList.add('morphicons-icon');
  element.replaceChildren(svg);
  element.dataset.morphiconsName = name;
}

function renderLucideSlot(element) {
  if (!(element instanceof Element) || !element.matches('[data-lucide]')) return;
  const name = element.dataset.lucide.split('-').map((part) => part[0].toUpperCase() + part.slice(1)).join('');
  const shape = lucideShape(name);
  if (!shape || element.dataset.morphiconsName === name) return;
  const svg = makeSvg(canonicalD(shape), element.className);
  for (const attribute of ['width', 'height', 'style', 'aria-label', 'role']) {
    if (element.hasAttribute(attribute)) svg.setAttribute(attribute, element.getAttribute(attribute));
  }
  if (element.getAttribute('aria-hidden') === 'true') svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('morphicons-icon');
  element.replaceWith(svg);
}

function visit(root) {
  if (!(root instanceof Element || root instanceof Document)) return;
  if (root instanceof Element && root.matches('svg')) normalizeSvg(root);
  root.querySelectorAll?.('svg').forEach(normalizeSvg);
  if (root instanceof Element) renderLucideSlot(root);
  root.querySelectorAll?.('[data-lucide]').forEach(renderLucideSlot);
  for (const selector of GLYPH_SELECTORS) {
    if (root instanceof Element && root.matches(selector)) renderGlyph(root);
    root.querySelectorAll?.(selector).forEach((element) => renderGlyph(element));
  }
}

function serializeIconData(shape) {
  if (typeof shape === 'string') return shape;
  return canonicalD(shape);
}

function install() {
  visit(document);
  const arrow = serializeIconData(lucideShape('ChevronDown'));
  const dataUri = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="${SVG_NS}" viewBox="0 0 24 24"><path d="${arrow}" fill="none" stroke="#12316e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`)}`;
  document.documentElement.style.setProperty('--morphicons-select-chevron', `url("${dataUri}")`);

  observer = new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === 'characterData') visit(record.target.parentElement);
      else if (record.type === 'attributes') visit(record.target);
      record.addedNodes.forEach((node) => {
        if (node instanceof Element) visit(node);
        else if (node.nodeType === Node.TEXT_NODE) visit(node.parentElement);
      });
    }
  });
  observer.observe(document.body, { attributes: true, attributeFilter: ['open'], childList: true, characterData: true, subtree: true });
}

window.MorphiconsIcons = {
  install,
  render: visit,
  set(element, name) {
    renderGlyph(element, name);
  },
  morph(element, name, spring = 'snappy') {
    const shape = lucideShape(name);
    const path = element?.matches?.('path') ? element : element?.querySelector?.('path');
    if (!shape || !path) return null;
    let handle = morphHandles.get(path);
    if (!handle) {
      handle = createMorph(path, path.getAttribute('d') || shape, { reducedMotion: 'user' });
      morphHandles.set(path, handle);
    }
    handle.morphTo(shape, spring);
    return handle;
  },
};

install();
