/** Grafik SVG buatan sendiri, warna dari token --viz-*. Semua menerima ariaLabel yang sudah diterjemahkan. */
import { useState } from 'react';

export const VIZ = ['var(--viz-1)', 'var(--viz-2)', 'var(--viz-3)', 'var(--viz-4)'];

/** Garis area kecil. data: [{label,value}] */
export function Spark({ data, tone = 0, height = 44, ariaLabel, className = '' }) {
	const w = 200;
	const max = Math.max(...data.map((d) => d.value));
	const min = Math.min(...data.map((d) => d.value));
	const span = Math.max(1e-6, max - min);
	const pts = data.map((d, i) => [(i / (data.length - 1)) * w, height - 4 - ((d.value - min) / span) * (height - 10)]);
	const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
	const last = pts[pts.length - 1];
	return (
		<svg viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none" className={`block h-11 w-full ${className}`} role="img" aria-label={ariaLabel}>
			<path d={`${line} L${w} ${height} L0 ${height} Z`} fill={VIZ[tone]} opacity="0.14" />
			<path d={line} fill="none" stroke={VIZ[tone]} strokeWidth="2" vectorEffect="non-scaling-stroke" />
			<circle cx={last[0] - 2} cy={last[1]} r="3" fill={VIZ[tone]} />
		</svg>
	);
}

/** Batang mini. highlight = indeks yang diberi warna aksen. */
export function MiniBars({ data, highlight = -1, height = 52, ariaLabel, className = '' }) {
	const max = Math.max(1, ...data.map((d) => d.value));
	const bw = 100 / data.length;
	return (
		<svg viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" className={`block h-[52px] w-full ${className}`} role="img" aria-label={ariaLabel}>
			{data.map((d, i) => {
				const h = Math.max(2, (d.value / max) * (height - 4));
				return (
					<rect key={d.label} x={i * bw + bw * 0.14} y={height - h} width={bw * 0.72} height={h} fill={i === highlight ? VIZ[1] : VIZ[0]} opacity={i === highlight ? 1 : 0.8}>
						<title>{`${d.label}: ${d.value}`}</title>
					</rect>
				);
			})}
		</svg>
	);
}

/** Cincin progres. value 0..1 */
export function Ring({ value, size = 76, stroke = 9, tone = 0, children, ariaLabel }) {
	const r = (size - stroke) / 2;
	const c = 2 * Math.PI * r;
	const v = Math.min(1, Math.max(0, value));
	return (
		<div className="relative shrink-0" style={{ width: size, height: size }}>
			<svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" role="img" aria-label={ariaLabel}>
				<circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--viz-grid)" strokeWidth={stroke} />
				<circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={VIZ[tone]} strokeWidth={stroke} strokeDasharray={`${c * v} ${c}`} />
			</svg>
			<div className="absolute inset-0 grid place-content-center text-center text-sm font-semibold num">{children}</div>
		</div>
	);
}

/** Batang bertumpuk. data: [{label, parts:[n,...]}], names: nama tiap bagian. Tooltip: panel di atas batang saat hover/fokus. */
export function StackedBars({ data, names, format = String, height = 230, ariaLabel }) {
	const [hover, setHover] = useState(null);
	const W = 640;
	const pad = { t: 14, r: 8, b: 26, l: 52 };
	const iw = W - pad.l - pad.r;
	const ih = height - pad.t - pad.b;
	const totals = data.map((d) => d.parts.reduce((a, b) => a + b, 0));
	const m = Math.max(...totals);
	const mag = 10 ** Math.floor(Math.log10(m));
	const max = Math.ceil((m * 1.08) / mag) * mag;
	const slot = iw / data.length;
	const bw = Math.min(46, slot * 0.6);
	return (
		<div className="min-w-0">
			<svg viewBox={`0 0 ${W} ${height}`} className="block h-auto w-full select-none" role="img" aria-label={ariaLabel}>
				{[0, 0.5, 1].map((f) => (
					<g key={f}>
						<line x1={pad.l} x2={W - pad.r} y1={pad.t + ih * (1 - f)} y2={pad.t + ih * (1 - f)} stroke="var(--viz-grid)" />
						<text x={pad.l - 8} y={pad.t + ih * (1 - f)} dy="0.32em" textAnchor="end" className="fill-muted text-[11px]">
							{format(max * f)}
						</text>
					</g>
				))}
				{data.map((d, i) => {
					let y = pad.t + ih;
					const x = pad.l + slot * i + (slot - bw) / 2;
					return (
						<g key={d.label} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)} opacity={hover == null || hover === i ? 1 : 0.5}>
							<rect x={pad.l + slot * i} y={pad.t} width={slot} height={ih} fill="transparent" />
							{d.parts.map((p, pi) => {
								const h = (p / max) * ih;
								y -= h;
								return <rect key={pi} x={x} y={y} width={bw} height={h} fill={VIZ[pi]} stroke="var(--surface)" strokeWidth="1" />;
							})}
							<text x={x + bw / 2} y={height - 8} textAnchor="middle" className="fill-muted text-[11px]">
								{d.label}
							</text>
						</g>
					);
				})}
			</svg>
			<div className="mt-1 flex min-h-5 flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
				{names.map((n, i) => (
					<span key={n} className="inline-flex items-center gap-1.5">
						<span className="size-2.5" style={{ background: VIZ[i] }} aria-hidden="true"></span>
						{n}
						{hover != null && <span className="num font-semibold text-fg">{format(data[hover].parts[i])}</span>}
					</span>
				))}
			</div>
		</div>
	);
}

/** Heatmap grid. rows: array of arrays. */
export function Heatmap({ rows, rowLabels, colLabels, ariaLabel, cellTitle = (v) => String(v), className = '' }) {
	const max = Math.max(1, ...rows.flat());
	return (
		<div className={`min-w-0 ${className}`}>
			<div role="img" aria-label={ariaLabel} className="grid gap-[3px]" style={{ gridTemplateColumns: `2rem repeat(${colLabels.length}, minmax(0, 1fr))` }}>
				<span></span>
				{colLabels.map((c) => (
					<span key={c} className="text-center text-[10px] text-muted num">
						{c}
					</span>
				))}
				{rows.map((r, ri) => (
					<div key={rowLabels[ri]} className="contents">
						<span className="self-center text-[11px] text-muted">{rowLabels[ri]}</span>
						{r.map((v, ci) => (
							<span
								key={ci}
								title={cellTitle(v, ri, ci)}
								className="aspect-[2.1/1] min-h-[14px]"
								style={{ background: `color-mix(in oklab, var(--viz-1) ${Math.round((v / max) * 100)}%, var(--viz-grid))` }}
							></span>
						))}
					</div>
				))}
			</div>
		</div>
	);
}

/** Bar horizontal peringkat. */
export function HBars({ data, format = String, tone = 0 }) {
	const max = Math.max(1, ...data.map((d) => d.value));
	return (
		<ul className="grid grid-cols-1 gap-3">
			{data.map((d, i) => (
				<li key={d.label} className="grid grid-cols-[minmax(3.5rem,5rem)_1fr_auto] items-center gap-3 text-sm">
					<span className="truncate text-muted">{d.label}</span>
					<span className="h-3 bg-[var(--viz-grid)]">
						<span className="block h-full" style={{ width: `${(d.value / max) * 100}%`, background: VIZ[i === 0 ? 1 : tone] }}></span>
					</span>
					<span className="num text-right font-semibold whitespace-nowrap">{format(d.value)}</span>
				</li>
			))}
		</ul>
	);
}

/** Donat sederhana dengan legenda. */
export function Donut({ data, centerValue, centerLabel, ariaLabel }) {
	const R = 54;
	const C = 2 * Math.PI * R;
	const total = data.reduce((s, d) => s + d.value, 0) || 1;
	let acc = 0;
	const colors = [VIZ[0], VIZ[1], VIZ[2], VIZ[3], 'var(--muted)'];
	return (
		<div className="flex min-w-0 flex-col items-center gap-5 sm:flex-row">
			<div className="relative size-36 shrink-0">
				<svg viewBox="0 0 140 140" className="size-full -rotate-90" role="img" aria-label={ariaLabel}>
					{data.map((d, i) => {
						const len = (d.value / total) * C;
						const el = <circle key={d.label} cx="70" cy="70" r={R} fill="none" stroke={colors[i % colors.length]} strokeWidth="18" strokeDasharray={`${Math.max(0, len - 2)} ${C}`} strokeDashoffset={-acc} />;
						acc += len;
						return el;
					})}
				</svg>
				<div className="absolute inset-0 grid place-content-center text-center">
					<span className="num font-display text-2xl leading-none font-medium">{centerValue}</span>
					<span className="mt-1 text-[11px] text-muted">{centerLabel}</span>
				</div>
			</div>
			<ul className="grid min-w-0 flex-1 grid-cols-1 gap-1.5 text-sm">
				{data.map((d, i) => (
					<li key={d.label} className="flex items-center gap-2">
						<span className="size-2.5 shrink-0" style={{ background: colors[i % colors.length] }} aria-hidden="true"></span>
						<span className="min-w-0 flex-1 truncate">{d.label}</span>
						<span className="num font-semibold">{Math.round((d.value / total) * 100)}%</span>
					</li>
				))}
			</ul>
		</div>
	);
}
