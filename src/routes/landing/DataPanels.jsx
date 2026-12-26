import { Section } from './parts.jsx';
import { Heatmap } from '../../lib/charts/Viz.jsx';
import { t, tm } from '../../lib/i18n/index.js';
import { formatRupiah } from '../../lib/utils/format.js';

/** Lama servis (hari): min, maks, rata-rata. Urutan sama dengan i18n landing.info.duration.rows */
const DURATION = [
	[1, 2, 1.5],
	[1, 2, 1],
	[2, 4, 3],
	[3, 5, 4],
	[3, 6, 4],
	[1, 3, 2]
];
/** Keramaian per hari (Sen..Sab) x jam 08..17 (0 sampai 4) */
const CROWD = [
	[1, 3, 4, 3, 1, 2, 3, 3, 2, 1],
	[1, 2, 3, 2, 1, 1, 2, 2, 2, 1],
	[1, 2, 3, 3, 1, 1, 2, 3, 2, 1],
	[1, 3, 4, 3, 2, 2, 3, 3, 2, 1],
	[2, 3, 4, 4, 2, 2, 3, 4, 3, 2],
	[3, 4, 4, 4, 3, 3, 3, 2, 1, 0]
];
const FEES = [15000, 25000, 40000];
/** Titik wilayah di peta: nama, x, y, perataan teks */
const SPOTS = [
	['Ngagel', 176, 158, 'end'], ['Darmo', 166, 216, 'end'], ['Gubeng', 232, 150, 'start'], ['Wonokromo', 238, 224, 'start'],
	['Rungkut', 296, 256, 'start'], ['Mulyosari', 306, 140, 'start'], ['Kertajaya', 190, 92, 'middle'], ['Jemursari', 100, 250, 'end'],
	['Gunung Anyar', 210, 340, 'middle'], ['Tambaksari', 64, 120, 'start'], ['Dukuh Kupang', 300, 62, 'start']
];

function Sheet({ index, code, title, children }) {
	return (
		<article
			className="border border-fg bg-page lg:sticky"
			style={{ top: `calc(3.5rem + ${index * 3.25}rem)` }}
			aria-labelledby={`sheet-${code}`}
		>
			<header className="flex h-[3.25rem] items-center gap-3 border-b border-fg bg-fg px-4 text-page sm:px-5">
				<span className="font-mono text-xs tracking-[0.18em]">{code}</span>
				<h3 id={`sheet-${code}`} className="font-sans text-base font-semibold">
					{title}
				</h3>
			</header>
			<div className="p-4 sm:p-6">{children}</div>
		</article>
	);
}

function Duration() {
	const rows = tm('landing.info.duration.rows');
	return (
		<div>
			<p className="max-w-[60ch] text-muted">{t('landing.info.duration.lead')}</p>
			<ul className="mt-5 grid grid-cols-1 gap-3">
				{rows.map((r, i) => {
					const [min, max, avg] = DURATION[i];
					return (
						<li key={r} className="grid grid-cols-1 items-center gap-1.5 sm:grid-cols-[13rem_minmax(0,1fr)_7rem] sm:gap-4">
							<span className="text-sm font-medium">{r}</span>
							<span className="relative block h-3.5 bg-[var(--viz-grid)]" aria-hidden="true">
								<span className="absolute inset-y-0 bg-[var(--viz-1)]" style={{ left: `${((min - 1) / 6) * 100}%`, width: `${((max - min + 1) / 6) * 100}%` }}></span>
								<span className="absolute -inset-y-1 w-[3px] bg-[var(--viz-2)]" style={{ left: `calc(${((avg - 0.5) / 6) * 100}% - 1px)` }}></span>
							</span>
							<span className="num text-sm text-muted sm:text-right">{t('landing.info.duration.range', { min, max })}</span>
						</li>
					);
				})}
			</ul>
			<div className="mt-3 hidden grid-cols-[13rem_minmax(0,1fr)_7rem] gap-4 font-mono text-[10px] text-muted sm:grid" aria-hidden="true">
				<span></span>
				<span className="flex justify-between">
					{[1, 2, 3, 4, 5, 6].map((d) => (
						<span key={d}>{d}</span>
					))}
				</span>
				<span></span>
			</div>
			<p className="mt-4 flex items-center gap-2 text-xs text-muted">
				<span className="inline-block h-3 w-[3px] bg-[var(--viz-2)]" aria-hidden="true"></span>
				{t('landing.info.duration.legend')}
			</p>
		</div>
	);
}

function Crowd() {
	return (
		<div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-10">
			<div>
				<Heatmap
					rows={CROWD}
					rowLabels={tm('landing.info.crowd.days')}
					colLabels={['08', '09', '10', '11', '12', '13', '14', '15', '16', '17']}
					ariaLabel={t('landing.info.crowd.alt')}
					cellTitle={(v) => t(`landing.info.crowd.level${v}`)}
				/>
				<div className="mt-3 flex items-center gap-2 text-xs text-muted">
					<span>{t('landing.info.crowd.quiet')}</span>
					<span className="h-2.5 w-24" style={{ background: 'linear-gradient(to right, var(--viz-grid), var(--viz-1))' }} aria-hidden="true"></span>
					<span>{t('landing.info.crowd.busy')}</span>
				</div>
			</div>
			<div>
				<p className="text-muted">{t('landing.info.crowd.lead')}</p>
				<ul className="mt-4 grid grid-cols-1 gap-2 text-sm">
					{tm('landing.info.crowd.tips').map((tip) => (
						<li key={tip} className="border-l-2 border-primary pl-3">
							{tip}
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}

function AreaMap() {
	const zones = tm('landing.info.area.zones');
	const rings = [58, 118, 180];
	return (
		<div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
			<svg viewBox="0 0 400 380" className="mx-auto block h-auto w-full max-w-[460px]" role="img" aria-label={t('landing.info.area.alt')}>
				<rect x="0.5" y="0.5" width="399" height="379" fill="none" stroke="var(--line)" />
				<path d="M0 300 C80 270 120 330 200 300 S340 250 400 280" fill="none" stroke="var(--viz-1)" strokeWidth="10" opacity="0.18" />
				<path d="M20 40 L380 330 M60 360 L330 20 M0 200 L400 190" stroke="var(--line)" strokeWidth="3" fill="none" />
				{[...rings].reverse().map((r, i) => (
					<circle key={r} cx="200" cy="190" r={r} fill="var(--viz-1)" opacity={0.08 + (2 - i) * 0.07} stroke="var(--viz-1)" strokeDasharray="4 4" />
				))}
				<circle cx="200" cy="190" r="9" fill="var(--accent)" stroke="var(--fg)" strokeWidth="2" />
				<text x="200" y="212" textAnchor="middle" className="fill-fg text-[12px] font-semibold">
					{t('landing.info.area.shop')}
				</text>
				{SPOTS.map(([name, x, y, anchor]) => (
					<g key={name}>
						<circle cx={x} cy={y} r="3" fill="var(--fg)" />
						<text x={x + (anchor === 'end' ? -7 : anchor === 'start' ? 7 : 0)} y={y + (anchor === 'middle' ? 15 : 4)} textAnchor={anchor} className="fill-muted text-[11px]">
							{name}
						</text>
					</g>
				))}
			</svg>
			<ul className="grid grid-cols-1 content-start gap-0 border-t border-fg">
				{zones.map((z, i) => (
					<li key={z.name} className="grid grid-cols-[1fr_auto] gap-x-4 border-b border-line py-4">
						<div>
							<h4 className="font-sans text-base font-semibold">{z.name}</h4>
							<p className="mt-1 text-sm text-muted">{z.spots.join(', ')}</p>
						</div>
						<p className="num font-display text-2xl font-medium">{formatRupiah(FEES[i])}</p>
					</li>
				))}
				<li className="pt-4 text-sm text-muted">{t('landing.info.area.note')}</li>
			</ul>
		</div>
	);
}

export default function DataPanels() {
	return (
		<Section id="info" n={3} label={t('landing.info.label')} labelledBy="info-title" className="pb-16 lg:pb-24">
			<h2 id="info-title" className="mt-3 max-w-[26ch] text-[clamp(1.8rem,3.6vw,3rem)] leading-[1.1] text-balance">
				{t('landing.info.title')}
			</h2>
			<div className="mt-8 grid grid-cols-1 gap-5 lg:gap-0 lg:space-y-4">
				<Sheet index={0} code="3A" title={t('landing.info.duration.title')}>
					<Duration />
				</Sheet>
				<Sheet index={1} code="3B" title={t('landing.info.crowd.title')}>
					<Crowd />
				</Sheet>
				<Sheet index={2} code="3C" title={t('landing.info.area.title')}>
					<AreaMap />
				</Sheet>
			</div>
		</Section>
	);
}
