/** Beranda "Papan Antrean": pita 4 mini-chart, papan kolom alur kerja, lalu grafik tren. */
import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Card from '../../lib/components/Card.jsx';
import Badge from '../../lib/components/Badge.jsx';
import Button from '../../lib/components/Button.jsx';
import Drawer from '../../lib/components/Drawer.jsx';
import { Spark, MiniBars, Ring, StackedBars, Heatmap, HBars, Donut } from '../../lib/charts/Viz.jsx';
import { makeRepairs, makeDashboardSeries } from '../../lib/data/shop.js';
import { t, tm, i18n } from '../../lib/i18n/index.js';
import { formatRupiah, formatRupiahShort, formatDate, initials } from '../../lib/utils/format.js';
import { toast } from '../../lib/stores/toast.js';
import { REF_DATE } from '../../lib/data/dummy.js';

const series = makeDashboardSeries();
const seed = makeRepairs(32, 23);
const COLS = ['masuk', 'dikerjakan', 'menunggu', 'selesai'];
const COL_OF = { didiagnosa: 'masuk', dikerjakan: 'dikerjakan', tunggu_part: 'menunggu', selesai: 'selesai' };
const TONE = { masuk: 'neutral', dikerjakan: 'primary', menunggu: 'warning', selesai: 'success' };

function Kpi({ label, value, delta, good = true, children }) {
	return (
		<div className="flex min-w-0 flex-col gap-2 border-b border-line p-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0 [&:nth-child(2)]:sm:border-r-0 lg:[&:nth-child(2)]:border-r">
			<p className="font-sans text-xs font-semibold tracking-[0.14em] text-muted uppercase">{label}</p>
			<div className="flex items-baseline justify-between gap-2">
				<p className="num font-display text-3xl leading-none font-medium">{value}</p>
				<p className={`num text-xs font-semibold ${good ? 'text-primary' : 'text-stamp'}`}>{delta}</p>
			</div>
			{children}
		</div>
	);
}

export default function Dashboard() {
	const [cards, setCards] = useState(() => seed.map((r) => ({ ...r, col: COL_OF[r.status] })));
	const [open, setOpen] = useState(null);
	const intl = i18n.intl;
	const colNames = tm('dashboard.columns');
	const days = tm('dashboard.days');
	const device = (c) => `${t(`device.${c.type}`)} ${c.brand} ${c.spec}`;

	function move(id, dir) {
		setCards((list) =>
			list.map((c) => {
				if (c.id !== id) return c;
				const i = Math.min(3, Math.max(0, COLS.indexOf(c.col) + dir));
				return { ...c, col: COLS[i] };
			})
		);
		toast.success(t('dashboard.moved'));
	}
	const sel = cards.find((c) => c.id === open);

	return (
		<>
			<title>{`${t('nav.dashboard')} · ${t('brand.name')}`}</title>
			<div className="flex flex-wrap items-end justify-between gap-3">
				<h1 className="text-4xl font-medium sm:text-5xl">{t('dashboard.title')}</h1>
				<p className="num font-mono text-xs tracking-[0.14em] text-muted uppercase">{formatDate(REF_DATE, 'long', intl)}</p>
			</div>

			<section aria-label={t('dashboard.strip')} className="mt-6 grid grid-cols-1 border border-fg bg-surface sm:grid-cols-2 lg:grid-cols-4">
				<Kpi label={t('dashboard.kpi.intake')} value="38" delta="+6" >
					<MiniBars data={series.hours} highlight={2} ariaLabel={t('dashboard.kpi.intakeAlt')} />
				</Kpi>
				<Kpi label={t('dashboard.kpi.wait')} value={t('dashboard.kpi.days', { n: '2,6' })} delta="-0,4">
					<Spark data={series.wait} ariaLabel={t('dashboard.kpi.waitAlt')} />
				</Kpi>
				<Kpi label={t('dashboard.kpi.done')} value="9/12" delta="75%">
					<div className="flex items-center gap-3">
						<Ring value={0.75} size={52} stroke={7} tone={1} ariaLabel={t('dashboard.kpi.doneAlt')}>
							<span className="text-[11px]">75%</span>
						</Ring>
						<p className="text-xs text-muted">{t('dashboard.kpi.target')}</p>
					</div>
				</Kpi>
				<Kpi label={t('dashboard.kpi.value')} value={formatRupiahShort(2140000, intl)} delta="+12%">
					<Spark data={series.money} tone={2} ariaLabel={t('dashboard.kpi.valueAlt')} />
				</Kpi>
			</section>

			<section aria-label={t('dashboard.board')} className="mt-6">
				<div className="-mx-3 flex snap-x gap-3 overflow-x-auto px-3 pb-3 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-4 lg:overflow-visible">
					{COLS.map((col, ci) => {
						const list = cards.filter((c) => c.col === col);
						return (
							<div key={col} className="min-w-[17.5rem] flex-1 snap-start border border-fg bg-surface lg:min-w-0">
								<header className="flex items-center justify-between border-b border-fg px-3 py-2.5">
									<h2 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase">{colNames[ci]}</h2>
									<span className="num bg-fg px-1.5 font-mono text-xs text-page">{list.length}</span>
								</header>
								<ul className="grid grid-cols-1 gap-2 p-2">
									{list.slice(0, 5).map((c) => (
										<li key={c.id} className="border border-line bg-page">
											<button type="button" className="spring block w-full p-3 text-left hover:border-fg" onClick={() => setOpen(c.id)}>
												<span className="flex items-center justify-between gap-2">
													<span className="font-mono text-[11px] text-muted">{c.id}</span>
													<span className="grid size-6 shrink-0 place-items-center bg-fg font-mono text-[10px] text-page" title={c.tech}>
														{initials(c.tech)}
													</span>
												</span>
												<span className="mt-1 block text-sm font-semibold">{device(c)}</span>
												<span className="mt-1 block truncate text-xs text-muted">{c.diagnosis}</span>
												<span className="num mt-2 flex justify-between text-xs">
													<span>{formatRupiah(c.estimate)}</span>
													<span className="text-muted">{t('dashboard.age', { n: c.days })}</span>
												</span>
											</button>
										</li>
									))}
								</ul>
								{list.length > 5 && <p className="px-3 pb-3 text-xs text-muted">{t('dashboard.more', { n: list.length - 5 })}</p>}
							</div>
						);
					})}
				</div>
			</section>

			<div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
				<Card title={t('dashboard.weekly')} className="border-fg lg:col-span-2">
					<StackedBars data={series.weekly.map((d, i) => ({ label: days[i], parts: d.parts }))} names={tm('dashboard.cats')} format={(v) => formatRupiahShort(v, intl)} ariaLabel={t('dashboard.weeklyAlt')} />
				</Card>
				<Card title={t('dashboard.mix')} className="border-fg">
					<Donut data={series.mix.map((m) => ({ label: t(`device.${m.key}`), value: m.value }))} centerValue="119" centerLabel={t('dashboard.mixUnit')} ariaLabel={t('dashboard.mixAlt')} />
				</Card>
				<Card title={t('dashboard.heat')} className="border-fg lg:col-span-2">
					<Heatmap rows={series.heat} rowLabels={days} colLabels={['08', '09', '10', '11', '12', '13', '14', '15', '16', '17']} ariaLabel={t('dashboard.heatAlt')} cellTitle={(v) => t('dashboard.heatCell', { n: v })} />
				</Card>
				<Card title={t('dashboard.techs')} className="border-fg">
					<HBars data={series.techs} />
				</Card>
			</div>

			<Drawer
				open={!!sel}
				onClose={() => setOpen(null)}
				title={sel ? device(sel) : ''}
				footer={
					sel && (
						<>
							<Button variant="outline" size="sm" className="rounded-[2px]" disabled={sel.col === 'masuk'} onClick={() => move(sel.id, -1)}>
								<ArrowLeft className="size-4" aria-hidden="true" />
								{t('dashboard.back')}
							</Button>
							<Button size="sm" className="rounded-[2px]" disabled={sel.col === 'selesai'} onClick={() => move(sel.id, 1)}>
								{t('dashboard.next')}
								<ArrowRight className="size-4" aria-hidden="true" />
							</Button>
						</>
					)
				}
			>
				{sel && (
					<dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 text-sm">
						<dt className="text-muted">{t('dashboard.d.id')}</dt>
						<dd className="m-0 font-mono">{sel.id}</dd>
						<dt className="text-muted">{t('dashboard.d.customer')}</dt>
						<dd className="m-0">{sel.customer}</dd>
						<dt className="text-muted">{t('dashboard.d.diagnosis')}</dt>
						<dd className="m-0">{sel.diagnosis}</dd>
						<dt className="text-muted">{t('dashboard.d.estimate')}</dt>
						<dd className="num m-0 font-semibold">{formatRupiah(sel.estimate)}</dd>
						<dt className="text-muted">{t('dashboard.d.approval')}</dt>
						<dd className="m-0">{t(`approval.${sel.approval}`)}</dd>
						<dt className="text-muted">{t('dashboard.d.tech')}</dt>
						<dd className="m-0">{sel.tech}</dd>
						<dt className="text-muted">{t('dashboard.d.stage')}</dt>
						<dd className="m-0">
							<Badge tone={TONE[sel.col]} dot>
								{colNames[COLS.indexOf(sel.col)]}
							</Badge>
						</dd>
					</dl>
				)}
			</Drawer>
		</>
	);
}
