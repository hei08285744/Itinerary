import { MODE_FRAMES, paintFrame, resolvePreset } from 'https://cdn.jsdelivr.net/npm/thinking-orbs@0.3.2/dist/engine.es.js';

const host = document.getElementById('aiPlannerAtmosphere');
const canvas = document.getElementById('aiPlannerAtmosphereCanvas');
const askCanvas = document.getElementById('aiPlannerAskOrb');
const packingAskCanvas = document.getElementById('packingAskOrb');
const prompt = document.querySelector('.ai-planner-prompt');
const form = document.getElementById('aiPlannerForm');
const packingForm = document.getElementById('packingAssistantForm');
const heading = document.getElementById('aiPlannerDetailsTitle');

if (host && canvas && prompt && heading) {
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Could not initialize the Aitinerary orb canvas.');
  const askContext = askCanvas?.getContext('2d');
  const packingAskContext = packingAskCanvas?.getContext('2d');
  if (askCanvas && !askContext) throw new Error('Could not initialize the Aitinerary button orb canvas.');
  if (packingAskCanvas && !packingAskContext) throw new Error('Could not initialize the packing button orb canvas.');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const presetSize = 64;
  const size = 240;
  const scale = size / presetSize;
  const preset = resolvePreset('connecting', presetSize);
  const renderFrame = MODE_FRAMES[preset.mode];
  [askCanvas, packingAskCanvas].forEach((buttonCanvas) => {
    if (!buttonCanvas) return;
    buttonCanvas.width = presetSize;
    buttonCanvas.height = presetSize;
  });
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let frameId = 0;
  let visible = false;
  let packingVisible = false;
  let packingBusy = packingForm?.getAttribute('aria-busy') === 'true';

  function shouldAnimate() {
    return !reducedMotion.matches && !document.hidden
      && (visible || (packingVisible && packingBusy));
  }

  function drawButtonOrb(buttonContext, isBusy, elapsed) {
    if (!buttonContext) return;
    buttonContext.clearRect(0, 0, presetSize, presetSize);
    if (!isBusy) return;
    paintFrame(buttonContext, renderFrame(presetSize, elapsed, preset.opts), false);
    buttonContext.save();
    buttonContext.globalCompositeOperation = 'source-in';
    buttonContext.fillStyle = '#fff';
    buttonContext.fillRect(0, 0, presetSize, presetSize);
    buttonContext.restore();
  }

  function resize() {
    const bounds = host.getBoundingClientRect();
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, Math.round(bounds.width));
    height = Math.max(1, Math.round(bounds.height));
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    draw(performance.now());
    start();
  }

  function draw(time) {
    if (!width || !height) return;

    const headingBounds = heading.getBoundingClientRect();
    const hostBounds = host.getBoundingClientRect();
    const centerX = headingBounds.left + headingBounds.width / 2 - hostBounds.left;
    const centerY = headingBounds.top + headingBounds.height / 2 - hostBounds.top;
    const elapsed = reducedMotion.matches ? 0.6 : (time / 1000) * preset.speed;

    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.clearRect(0, 0, width, height);
    context.save();
    context.translate(centerX - size / 2, centerY - size / 2);
    context.scale(scale, scale);
    paintFrame(context, renderFrame(presetSize, elapsed, preset.opts), false);
    context.restore();

    drawButtonOrb(askContext, form?.getAttribute('aria-busy') === 'true', elapsed);
    drawButtonOrb(packingAskContext, packingBusy, elapsed);
  }

  function animate(time) {
    frameId = 0;
    draw(time);
    if (shouldAnimate()) {
      frameId = requestAnimationFrame(animate);
    }
  }

  function start() {
    if (shouldAnimate() && !frameId) {
      frameId = requestAnimationFrame(animate);
    }
  }

  function stop() {
    if (frameId) cancelAnimationFrame(frameId);
    frameId = 0;
  }

  const visibilityObserver = new IntersectionObserver((entries) => {
    visible = entries.some((entry) => entry.isIntersecting);
    resize();
    if (visible) start();
    else if (!shouldAnimate()) stop();
  });
  visibilityObserver.observe(prompt);

  if (form && askContext) {
    const busyObserver = new MutationObserver(() => {
      draw(performance.now());
      start();
      if (!shouldAnimate()) stop();
    });
    busyObserver.observe(form, { attributes: true, attributeFilter: ['aria-busy'] });
  }

  if (packingForm && packingAskContext) {
    const packingVisibilityObserver = new IntersectionObserver((entries) => {
      packingVisible = entries.some((entry) => entry.isIntersecting);
      draw(performance.now());
      if (shouldAnimate()) start();
      else if (!visible) stop();
    });
    packingVisibilityObserver.observe(packingForm);

    const packingBusyObserver = new MutationObserver(() => {
      packingBusy = packingForm.getAttribute('aria-busy') === 'true';
      draw(performance.now());
      if (shouldAnimate()) start();
      else if (!visible) stop();
    });
    packingBusyObserver.observe(packingForm, { attributes: true, attributeFilter: ['aria-busy'] });
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  resizeObserver.observe(prompt);

  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  reducedMotion.addEventListener('change', () => {
    stop();
    draw(performance.now());
    start();
  });

  resize();
  requestAnimationFrame(resize);
}
