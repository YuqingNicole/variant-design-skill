import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type KeyboardEvent as KeyEvent, type MouseEvent as ClickEvent } from 'react';
import { createPortal } from 'react-dom';
import { sections as all } from 'virtual:inspiration/jump';
import { t, type Localized } from './i18n/localized';
import { localePath } from './i18n/locale-route';
import { onOwn, own } from './quick-jump-own';
import type { Locale } from './i18n/locales';
import { aimAt, aimByKey, fan, fitLabel, labelsOf, lineHeight, middle, noAim, piece, placeFor, sizeFor, TAU, type Aim } from './quick-jump';
import { useLeave } from './leave';
import './quick-jump.css';
// The quick-jump wheel (docs/design-system.md 12.30), loaded the first time JumpButton.tsx opens it. The first ring is the site's
// sections, the second the highlighted section's tags; every segment is a real link. The idea and part of the geometry come from beUI's
// Volvelle (MIT, notice in quick-jump.ts).
const m = {
  title: { zh: '快速跳转', en: 'Quick jump' }, ask: { zh: '去哪里？', en: 'Where to?' }, close: { zh: '关闭', en: 'Close' }, open: { zh: '打开 →', en: 'Open →' }, key: { zh: '快捷键 J', en: 'Shortcut: J' },
  help: { zh: '左右方向键换一项，向下键打开标签，向上键返回，回车前往，Esc 关闭。', en: 'Left and right arrows change the item, down opens its tags, up goes back, Enter goes there, Escape closes.' },
} satisfies Record<string, Localized>;
// The press that opened the wheel, kept by the button while this file loads. `up` says it has ended already.
export type Press = { x: number; y: number; touch: boolean; up: boolean };
const slop = 8;
const plain = (e: ClickEvent) => !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey);

type Props = { language: Locale; route: string; press?: Press; onClose: () => void };
// Signing in or out as the owner while the wheel is open changes its sections; it then starts again with the new ones.
export function QuickJump(props: Props) { const mine = useSyncExternalStore(onOwn, own); return <Wheel key={mine ? 'owner' : 'all'} {...props} sections={(mine ?? all)[props.language]}/>; }
function Wheel({ language, route, press, onClose, sections }: Props & { sections: typeof all[Locale] }) {
  const l = (k: keyof typeof m) => t(m[k], language);
  const layer = useRef<HTMLDivElement>(null); useLeave(layer);
  const [view, setView] = useState(() => ({ w: innerWidth, h: innerHeight }));
  const size = useMemo(() => sizeFor(view.w, view.h), [view]), place = placeFor(view.w, view.h, size.radius, press);
  // By keyboard the wheel opens on the section this page is in, or the first.
  const [aim, setAim] = useState<Aim>(() => press ? noAim : { item: Math.max(0, sections.findIndex(s => [s, ...s.tags].some(e => route === e.href || route.startsWith(e.href + '/')))), tag: -1, out: false });
  const [touch, setTouch] = useState(press?.touch ?? false);
  const item = sections[aim.item], shown = item?.tags[aim.tag] ?? item;
  const { cells, labels } = useMemo(() => {
    // Measured in the face the wheel is drawn in, which is the page's, not the body's.
    const pen = document.createElement('canvas').getContext('2d');
    if (pen) pen.font = `500 ${size.font}px ${getComputedStyle(document.querySelector('.content-page') ?? document.body).fontFamily}`;
    const measure = (text: string) => pen?.measureText(text).width ?? text.length * size.font, own = sections.map(s => [s, ...s.tags].map(e => labelsOf(e, size.font, measure)));
    return { labels: own, cells: own.map(([, ...tags], i) => fan(middle(i, sections.length), tags, size.band)) };
  }, [sections, size]);
  // Opened before the web font arrived: measure again once it has.
  useEffect(() => { if (document.fonts.status === 'loading') void document.fonts.ready.then(() => setView(v => ({ ...v }))); }, []);
  // The window listeners read the latest render through this.
  const now = useRef({ aim, size, place, cells }); now.current = { aim, size, place, cells };
  const point = (next: Aim) => { now.current.aim = next; setAim(next); };

  // Keyboard focus follows the arrows only; a pointer highlights without moving it.
  const focus = (next: Aim) => layer.current?.querySelector<SVGAElement>(`[data-at="${next.item},${next.tag}"]`)?.focus({ preventScroll: true });
  useLayoutEffect(() => {
    if (press) layer.current?.focus({ preventScroll: true }); else focus(aim);
    const overflow = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = overflow; };
  }, []);
  // Before the next key can arrive, or a quick Enter would open the link the arrows just left.
  const moved = useRef(false);
  useLayoutEffect(() => { if (moved.current) { moved.current = false; focus(aim); } }, [aim]);

  const go = (href: string) => { onClose(); location.assign(localePath(href, language)); };
  // `held` is the press in progress: the one that opened the wheel, or a later one on it. A press that travels chooses where it ends.
  const held = useRef(press && !press.up ? { ...press, opening: true, entered: false, dragged: false } : null), swallow = useRef(false);
  useEffect(() => {
    const locate = (e: PointerEvent) => { const { place: p, size: s, aim: was, cells: c } = now.current, x = e.clientX - p.x, y = e.clientY - p.y, r = Math.hypot(x, y);
      return { r, next: aimAt((Math.atan2(x, -y) + TAU) % TAU, r, sections.length, s, was, c[was.item] ?? []) }; };
    const move = (e: PointerEvent) => {
      if (!e.isPrimary) return;
      const h = held.current;
      if (e.pointerType !== 'mouse' && !h) return;
      const { r, next } = locate(e), inside = r <= now.current.size.radius;
      if (h) {
        if (Math.hypot(e.clientX - h.x, e.clientY - h.y) > slop) h.dragged = true;
        if (!h.dragged) return;
        if (inside) h.entered = true;
        // The press that opened the wheel starts outside it, and highlights nothing on its way in.
        if (!h.entered) return;
      }
      point(inside ? next : noAim);
    };
    const down = (e: PointerEvent) => { swallow.current = false; setTouch(e.pointerType !== 'mouse'); if (e.isPrimary && e.button === 0) held.current = { x: e.clientX, y: e.clientY, touch: e.pointerType !== 'mouse', up: false, opening: false, entered: false, dragged: false }; };
    const up = (e: PointerEvent) => {
      const h = held.current; held.current = null;
      if (!h || !e.isPrimary) return;
      if (!h.dragged || !h.entered) return;
      swallow.current = true;// the click that follows a drag is not a second choice
      const { aim: at } = now.current, section = sections[at.item], end = section?.tags[at.tag] ?? section;
      if (end) go(end.href); else if (locate(e).r > now.current.size.radius) onClose();
    };
    const cancel = () => { held.current = null; };
    const resize = () => setView({ w: innerWidth, h: innerHeight });
    addEventListener('pointermove', move); addEventListener('pointerdown', down); addEventListener('pointerup', up); addEventListener('pointercancel', cancel); addEventListener('resize', resize);
    return () => { removeEventListener('pointermove', move); removeEventListener('pointerdown', down); removeEventListener('pointerup', up); removeEventListener('pointercancel', cancel); removeEventListener('resize', resize); };
  }, [sections]);

  const onKey = (e: KeyEvent) => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); onClose(); return; }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key.toLowerCase() === 'j') { e.preventDefault(); onClose(); return; }
    // Two stops: the highlighted link and Close.
    if (e.key === 'Tab') { e.preventDefault(); const close = layer.current?.querySelector<HTMLElement>('.jump-close');
      if (document.activeElement !== close) close?.focus(); else if (aim.item < 0) { moved.current = true; point({ item: 0, tag: -1, out: false }); } else focus(aim); return; }
    const next = aimByKey(e.key, aim, sections.map(s => s.tags.length));
    if (next) { e.preventDefault(); moved.current = true; point(next); }
  };
  // On a touch screen the first tap on a section opens its tags; a second one, or the middle, goes there.
  const onLink = (e: ClickEvent, i: number, tag: number, href: string) => {
    if (swallow.current) { e.preventDefault(); return; }
    if (!plain(e)) return;
    e.preventDefault();
    if (touch && e.detail && tag < 0 && sections[i].tags.length && !(aim.item === i && aim.out)) { point({ item: i, tag: -1, out: true }); return; }
    go(href);
  };
  const onLayer = (e: ClickEvent) => {
    if (swallow.current) { swallow.current = false; return; }
    if (Math.hypot(e.clientX - place.x, e.clientY - place.y) > size.radius) onClose();
  };
  const link = (i: number, tag: number) => { const s = sections[i], e = s.tags[tag] ?? s, on = aim.item === i && aim.tag === tag;
    const cell = tag < 0 ? { from: middle(i - .5, sections.length), to: middle(i + .5, sections.length) } : cells[i][tag], ring = tag < 0 ? size.ring : size.band, { label, x, y } = fitLabel(cell, ring, labels[i][tag + 1]);
    return <a key={tag} href={localePath(e.href, language)} data-at={`${i},${tag}`} className="jump-item" data-on={on || (tag < 0 && aim.item === i ? 'part' : undefined)} tabIndex={on ? 0 : -1} draggable={false}
      aria-label={`${tag < 0 ? '' : s.name + (language === 'zh' ? '，' : ', ')}${e.name}${language === 'zh' ? '，' : ', '}${e.n} ${e.note}`} onClick={c => { c.stopPropagation(); onLink(c, i, tag, e.href); }}
      onFocus={() => { if (!held.current && !(aim.item === i && aim.tag === tag)) point({ item: i, tag, out: tag >= 0 }); }}>
      <path d={piece(cell, ring, tag < 0 ? 8 : 6)}/>
      <text fontSize={size.font}>{label.lines.map((line, k) => <tspan key={k} x={x} y={y + size.font * (.35 + lineHeight * (k - (label.lines.length - 1) / 2))}>{line}</tspan>)}</text></a>; };
  // What the middle has room for: the full three lines, smaller ones, or just the count and its unit.
  const { radius } = size, big = radius >= 200, roomy = radius >= 160, small = big ? 13 : 12;
  // On <body>, like the search dialog: a transformed ancestor would trap the fixed layer.
  return createPortal(<div ref={layer} className="jump-layer content-page" role="dialog" aria-modal="true" aria-label={l('title')} aria-describedby="jump-help" tabIndex={-1} onKeyDown={onKey} onClick={onLayer} onDragStart={e => e.preventDefault()}>
    <p id="jump-help" hidden>{l('help')}</p>
    <svg className="jump-wheel" viewBox={`${-radius} ${-radius} ${radius * 2} ${radius * 2}`} width={radius * 2} height={radius * 2} style={{ left: place.x - radius, top: place.y - radius }}>
      {item && aim.out && <g className="jump-band" key={aim.item}>{item.tags.map((_, j) => link(aim.item, j))}</g>}
      <g className="jump-ring">{sections.map((_, i) => link(i, -1))}</g>
      <g className="jump-hub" aria-hidden="true" onClick={e => { if (shown && !swallow.current) { e.stopPropagation(); go(shown.href); } }}>
        <circle r={size.hub}/>
        {shown ? <><text className="jump-count" y={big ? touch ? 0 : 8 : roomy && touch ? -4 : roomy ? 4 : 0} fontSize={big ? 40 : roomy ? 28 : 22}>{shown.n}</text><text className="jump-note" y={big ? touch ? 20 : 32 : roomy && touch ? 12 : roomy ? 18 : 13} fontSize={small}>{shown.note}</text>{touch && roomy && <text className="jump-open" y={big ? 42 : 29} fontSize={small}>{l('open')}</text>}</>
          : <><text className="jump-ask" y={touch || !big ? 5 : 0} fontSize={big ? 24 : roomy ? 17 : 13}>{l('ask')}</text>{!touch && big && <text className="jump-note" y="24" fontSize={small}>{l('key')}</text>}</>}
      </g>
    </svg>
    <button type="button" className="jump-close" onClick={e => { e.stopPropagation(); onClose(); }}>{l('close')}</button>
  </div>, document.body);
}
