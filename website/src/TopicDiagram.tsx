// A decision topic's example picture (src/topics.ts `diagram`): a schematic we draw of the page's structure (plan columns,
// billing toggle, sub-tier switch, seat rows, comparison table), never a capture or the site's own artwork. RFC-008 §5 rules
// out screenshots of third-party sites and their share images do not show the pricing layout, so the structure we observed is
// drawn here in the site's own tokens: prices are bars, features are lines, and only plan names and short badges are words.
// Inline SVG in the lazy collection chunk: no request, no file, and it follows light and dark mode. The card shows it at about
// a third of its 1200×630 size, so type is drawn large and detail kept to what tells the structures apart.
import type { Diagram, DiagramPlan } from './topics';
import { t, type Localized } from './i18n/localized';
import type { Locale } from './i18n/locales';
const W = 1200, H = 630, X0 = 40, X1 = W - 40, PLAN_TOP = 104, TABLE_TOP = 458;
const m = {
  sticky: { zh: '表头吸顶', en: 'Sticky header' }, search: { zh: '搜索', en: 'Search' }, tag: { zh: '示意图', en: 'Diagram' },
} satisfies Record<string, Localized>;
type Box = { x: number; w: number };
const columns = (n: number, x0: number, x1: number, gap: number): Box[] => { const w = (x1 - x0 - gap * (n - 1)) / n; return Array.from({ length: n }, (_, i) => ({ x: x0 + i * (w + gap), w })); };
// Rough advance of a Latin label, enough to keep names, badges and segments inside their boxes.
const width = (s: string, size: number) => s.length * size * .56;
const fit = (s: string, size: number, room: number) => Math.min(size, Math.floor(room / (s.length * .56)));
const Bar = ({ x, y, w, h = 12, c = 'm' }: { x: number; y: number; w: number; h?: number; c?: string }) => <rect className={c} x={x} y={y} width={Math.max(w, 0)} height={h} rx={h / 2}/>;
// A segmented control with the second-to-last segment selected (yearly billing, or the middle sub-tier).
function Segments({ x, y, w, labels }: { x: number; y: number; w: number; labels: string[] }) {
  const h = 48, sw = (w - 8) / labels.length, active = labels.length - (labels.length > 2 ? 2 : 1), size = Math.min(...labels.map(l => fit(l, 24, sw - 12)));
  return <g><rect className="s" x={x} y={y} width={w} height={h} rx={h / 2}/><rect className="p" x={x + 4 + active * sw} y={y + 4} width={sw} height={h - 8} rx={(h - 8) / 2}/>
    {labels.map((l, i) => <text key={l} className={i === active ? 'k' : 'mt'} x={x + 4 + sw * (i + .5)} y={y + h / 2 + size * .36} fontSize={size} textAnchor="middle">{l}</text>)}</g>;
}
function Badge({ x, y, text }: { x: number; y: number; text: string }) { const w = width(text, 22) + 28;
  return <g><rect className="o p" x={x - w} y={y} width={w} height={34} rx={17}/><text className="k" x={x - w / 2} y={y + 24} fontSize={22} textAnchor="middle">{text}</text></g>; }

function Plan({ p, box, top, bottom, headline }: { p: DiagramPlan; box: Box; top: number; bottom: number; headline: boolean }) {
  const pad = 24, x = box.x + pad, w = box.w - pad * 2, out = [], size = fit(p.name, 40, w);
  let y = top + (headline ? 70 : 26) - (p.lead === 'tall' ? 12 : 0);
  out.push(<text key="n" className="k" x={x} y={y + 34} fontSize={size} fontWeight={500}>{p.name}</text>);
  // A badge sits beside the name when both fit, otherwise on its own line under it.
  const badgeBeside = p.badge && width(p.name, size) + width(p.badge, 22) + 40 <= w;
  if (p.badge && badgeBeside) out.push(<Badge key="b" x={x + w} y={y + 6} text={p.badge}/>);
  y += 58;
  if (p.badge && !badgeBeside) { out.push(<Badge key="b" x={x + width(p.badge, 22) + 28} y={y - 6} text={p.badge}/>); y += 42; }
  if (p.tiers) { out.push(<Segments key="t" x={x} y={y} w={w} labels={p.tiers}/>); y += 62; }
  if (!p.seats) { out.push(p.custom ? <rect key="c" className="o dash" x={x} y={y} width={w * .4} height={26} rx={13}/> : <Bar key="c" x={x} y={y} w={w * .32} h={26} c="k"/>);
    y += 46; }
  if (p.toggle) { out.push(<g key="g"><rect className="k" x={x} y={y} width={48} height={26} rx={13}/><circle className="p" cx={x + 35} cy={y + 13} r={9}/><Bar x={x + 62} y={y + 7} w={w * .36}/></g>); y += 44; }
  if (p.seats) p.seats.forEach((s, i) => { out.push(<g key={`s${i}`}><line className="l" x1={x} x2={x + w} y1={y} y2={y}/><text className="k" x={x} y={y + 34} fontSize={fit(s, 26, w * .34)}>{s}</text>
    {Array.from({ length: 3 - Math.min(i, 2) }, (_, j) => <circle key={j} className="m" cx={x + w * .38 + j * 20} cy={y + 25} r={7}/>)}<Bar x={x + w * .7} y={y + 17} w={w * .3} h={16} c="k"/></g>); y += 50; });
  const button = bottom - 58;
  for (let i = 0; y + 30 < button - 6 && i < 3; i++, y += 30) out.push(<g key={`f${i}`}><circle className="m" cx={x + 7} cy={y + 7} r={7}/><Bar x={x + 24} y={y + 1} w={w * [.68, .5, .58][i]}/></g>);
  out.push(<rect key="u" className={(p.solid ?? !!p.lead) ? 'k' : 'o'} x={x} y={button} width={w} height={40} rx={20}/>);
  return <g>{out}</g>;
}

// Said under the example's name, not on the drawing, where it covered lines.
export const DiagramTag = ({ locale }: { locale: Locale }) => <small className="topic-diagram-tag">{t(m.tag, locale)}</small>;
export function TopicDiagram({ diagram: d, locale, alt }: { diagram: Diagram; locale: Locale; alt: string }) {
  const n = d.plans.length, planBottom = d.extra ? 374 : 404, boxes = columns(n, X0, X1, d.frame === 'cards' ? 20 : 0), shapes = [], y = 26, top = PLAN_TOP;
  // The top strip: product chips and a currency picker, then the billing toggle.
  if (d.chips) shapes.push(<g key="ch"><rect className="s" x={X0} y={y} width={X1 - X0 - 220} height={52} rx={26}/>{Array.from({ length: 7 }, (_, i) => <g key={i}><circle className="m" cx={X0 + 36 + i * 128} cy={y + 26} r={10}/><Bar x={X0 + 54 + i * 128} y={y + 20} w={70}/></g>)}</g>);
  if (d.picker) shapes.push(<g key="pk"><rect className="s" x={X1 - 190} y={y} width={190} height={52} rx={10}/><Bar x={X1 - 166} y={y + 20} w={80} c="k"/><path className="o" d={`M${X1 - 50} ${y + 20}l10 10 10-10`}/></g>);
  if (d.toggle) { const labels = d.toggleLabels ?? ['Monthly', 'Yearly'], w = 340, x = d.toggle === 'center' ? (W - w) / 2 : X0; shapes.push(<g key="tg"><Segments x={x} y={y} w={w} labels={labels}/></g>); }
  // Frames: separate cards, one joined frame, two purpose groups (outlined and tinted), or bare columns split by hairlines.
  if (d.frame === 'cards') boxes.forEach((b, i) => { const p = d.plans[i], tall = p.lead === 'tall' ? 14 : 0;
    shapes.push(<rect key={`f${i}`} className={p.lead === 'outline' ? 'o thick s' : p.lead === 'tall' ? 'l s' : 'l'} x={b.x} y={top - tall} width={b.w} height={planBottom - top + tall * 2} rx={20}/>); });
  if (d.frame === 'joined') { shapes.push(<rect key="j" className="l" x={X0} y={top} width={X1 - X0} height={planBottom - top} rx={6}/>); boxes.slice(1).forEach((b, i) => shapes.push(<line key={`j${i}`} className="l" x1={b.x} x2={b.x} y1={top} y2={planBottom}/>)); }
  if (d.frame === 'none') boxes.slice(1).forEach((b, i) => shapes.push(<line key={`v${i}`} className="l" x1={b.x} x2={b.x} y1={top + 12} y2={planBottom - 12}/>));
  const planBox = (i: number): Box => d.frame !== 'groups' ? boxes[i] : { x: boxes[i].x + ((d.plans[i].group ?? 0) ? 12 : 0), w: boxes[i].w - 12 };
  if (d.frame === 'groups') for (const g of [0, 1] as const) { const ids = d.plans.flatMap((p, i) => (p.group ?? 0) === g ? [i] : []); if (!ids.length) continue;
    const first = planBox(ids[0]), last = planBox(ids.at(-1)!), x = first.x, w = last.x + last.w - x;
    shapes.push(<g key={`g${g}`}><rect className={g ? 's' : 'l'} x={x} y={top} width={w} height={planBottom - top} rx={16}/><Bar x={x + 24} y={top + 28} w={w * .6} h={26} c="k"/></g>); }
  d.plans.forEach((p, i) => shapes.push(<Plan key={`p${i}`} p={p} box={planBox(i)} top={top} bottom={planBottom} headline={d.frame === 'groups'}/>));
  if (d.extra) shapes.push(<g key="x"><rect className="l" x={X0} y={388} width={X1 - X0} height={38} rx={10}/><text className="mt" x={X0 + 22} y={415} fontSize={22}>{d.extra}</text></g>);
  // The comparison table: header (sticky or not, with search or filters), group headings, a tinted column, stacked or expandable cells.
  const tb = d.table, cols = tb.columns ?? d.plans.map(p => p.name), lead = 290, cells = columns(cols.length, X0 + lead, X1, 0), head = TABLE_TOP, hh = tb.prices ? 72 : 56;
  if (tb.tint !== undefined) shapes.push(<rect key="tt" className="s" x={cells[tb.tint].x} y={head} width={cells[tb.tint].w} height={H - head}/>);
  shapes.push(<rect key="th" className={tb.sticky ? 'p raised' : 'p'} x={X0 - 10} y={head} width={X1 - X0 + 20} height={hh} rx={8}/>);
  if (tb.search) shapes.push(<g key="sr"><rect className="o" x={X0} y={head + 8} width={lead - 30} height={40} rx={20}/><circle className="o" cx={X0 + 26} cy={head + 27} r={9}/><text className="mt" x={X0 + 46} y={head + 36} fontSize={22}>{t(m.search, locale)}…</text></g>);
  else if (tb.filters) shapes.push(<g key="fl"><rect className="s" x={X0} y={head + 10} width={130} height={36} rx={8}/><rect className="k" x={X0 + 148} y={head + 15} width={48} height={26} rx={13}/><circle className="p" cx={X0 + 183} cy={head + 28} r={9}/></g>);
  else shapes.push(<Bar key="tl" x={X0} y={head + 22} w={120} c="k"/>);
  cols.forEach((c, i) => { const cx = cells[i].x + cells[i].w / 2;
    shapes.push(<g key={`tc${i}`}><text className="k" x={cx} y={head + 36} fontSize={fit(c, 26, cells[i].w - 12)} textAnchor="middle" fontWeight={500}>{c}</text>{tb.prices && <Bar x={cx - 32} y={head + 50} w={64} h={10}/>}</g>); });
  if (tb.sticky) { const label = t(m.sticky, locale), w = Math.max(label.length * 24, width(label, 22)) + 32;
    shapes.push(<g key="st"><rect className="k" x={X1 - w} y={head - 44} width={w} height={36} rx={18}/><text className="p" x={X1 - w / 2} y={head - 19} fontSize={22} textAnchor="middle">{label}</text></g>); }
  let ry = head + hh + 20;
  for (let row = 0; ry < H - 10 && row < 4; row++) {
    if (tb.groups && row === 0) { shapes.push(<Bar key="gh" x={X0} y={ry} w={170} h={16} c="k"/>); ry += 34; }
    const stacked = tb.stacked && row === 0, rh = stacked ? 60 : 36, hot = tb.hover && row === 1;
    if (hot) shapes.push(<rect key="hr" className="s" x={X0 - 10} y={ry - 10} width={X1 - X0 + 20} height={rh} rx={8}/>);
    if (tb.expand) shapes.push(<path key={`ex${row}`} className="o" d={`M${X0 + 2} ${ry - 2}l8 8-8 8`}/>);
    shapes.push(<Bar key={`rl${row}`} x={X0 + (tb.expand ? 26 : 0)} y={ry} w={[170, 130, 200, 150][row]} h={11}/>);
    cells.forEach((c, i) => { const cx = c.x + c.w / 2, has = row === 0 || i >= row; // higher plans include more rows
      shapes.push(stacked && i % 2 ? <g key={`c${row}-${i}`}>{[0, 1, 2].map(k => <Bar key={k} x={cx - 36} y={ry - 6 + k * 18} w={72} h={9}/>)}</g>
        : has ? <circle key={`c${row}-${i}`} className="m" cx={cx} cy={ry + 5} r={8}/> : <Bar key={`c${row}-${i}`} x={cx - 12} y={ry + 3} w={24} h={5}/>); });
    ry += rh + 8;
  }
  return <span className="topic-diagram"><svg className="ts" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={alt} preserveAspectRatio="xMidYMid slice">{shapes}</svg></span>;
}
