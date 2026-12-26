import { useMemo, useState } from 'react';
import ManagePage, { Cell, StatusBadge } from '../../lib/components/ManagePage.jsx';
import { HBars, Ring } from '../../lib/charts/Viz.jsx';
import { makeCallouts, ZONES } from '../../lib/data/shop.js';
import { REF_DATE } from '../../lib/data/dummy.js';
import { t, tm, i18n } from '../../lib/i18n/index.js';
import { formatRupiah, formatRupiahShort, formatDateTime } from '../../lib/utils/format.js';

const STATUSES = ['dijadwalkan', 'berangkat', 'selesai', 'batal'];
const TECHS = ['Hasan', 'Joko', 'Wahyu', 'Dika'];

export default function Callouts() {
	const [rows, setRows] = useState(() => makeCallouts(28, 41));
	const intl = i18n.intl;
	const dayNames = tm('dashboard.days');
	const stat = useMemo(() => {
		// matriks teknisi x 7 hari ke depan dari tanggal acuan
		const grid = TECHS.map((n) =>
			Array.from({ length: 7 }, (_, d) => rows.filter((r) => r.tech === n && r.status !== 'batal' && Math.floor((new Date(r.at) - new Date(REF_DATE.toDateString())) / 86400000) === d).length)
		);
		const zones = ZONES.map((z) => ({ label: t(`zone.${z.id}`), value: rows.filter((r) => r.zone === z.id).reduce((s, r) => s + r.fee, 0) }));
		const done = rows.filter((r) => r.status === 'selesai').length;
		const closed = rows.filter((r) => r.status === 'selesai' || r.status === 'batal').length;
		return { grid, zones, ratio: closed ? done / closed : 0, done };
	}, [rows]);
	const startDay = REF_DATE.getDay();
	const dayLabel = (d) => dayNames[(startDay + 6 + d) % 7];

	return (
		<ManagePage
			title={t('nav.callouts')}
			addLabel={t('callouts.add')}
			rows={rows}
			setRows={setRows}
			idPrefix="PGL"
			rowName={(r) => r.id}
			searchKeys={['id', 'customer', 'address', 'item']}
			filter={{ key: 'status', label: t('manage.filterStatus'), allLabel: t('manage.all'), options: STATUSES.map((s) => ({ value: s, label: t(`status.${s}`) })) }}
			columns={[
				{ key: 'id', label: t('callouts.col.id'), sortable: true, hideBelow: 'sm' },
				{ key: 'customer', label: t('callouts.col.customer'), sortable: true },
				{ key: 'item', label: t('callouts.col.item'), hideBelow: 'md' },
				{ key: 'at', label: t('callouts.col.at'), sortable: true },
				{ key: 'fee', label: t('callouts.col.fee'), sortable: true, align: 'right', hideBelow: 'lg' },
				{ key: 'tech', label: t('callouts.col.tech'), hideBelow: 'lg' },
				{ key: 'status', label: t('callouts.col.status') }
			]}
			cell={(r, c) => {
				if (c.key === 'id') return <span className="font-mono text-xs whitespace-nowrap">{r.id}</span>;
				if (c.key === 'customer') return (<><span className="block font-medium">{r.customer}</span><span className="block max-w-[16rem] truncate text-xs text-muted">{r.address}</span></>);
				if (c.key === 'at') return <span className="num whitespace-nowrap">{formatDateTime(r.at, intl)}</span>;
				if (c.key === 'fee') return <span className="num whitespace-nowrap">{formatRupiah(r.fee)}</span>;
				if (c.key === 'status') return <StatusBadge code={r.status} />;
				return r[c.key];
			}}
			fields={[
				{ key: 'customer', label: t('callouts.col.customer'), required: true },
				{ key: 'address', label: t('callouts.f.address'), required: true, wide: true },
				{ key: 'item', label: t('callouts.col.item'), required: true, wide: true },
				{ key: 'at', label: t('callouts.col.at'), type: 'datetime', required: true, initial: '2026-12-02T10:00' },
				{ key: 'zone', label: t('callouts.f.zone'), options: ZONES.map((z) => ({ value: z.id, label: `${t(`zone.${z.id}`)} (${formatRupiah(z.fee)})` })) },
				{ key: 'tech', label: t('callouts.col.tech'), options: TECHS.map((n) => ({ value: n, label: n })) },
				{ key: 'status', label: t('callouts.col.status'), options: STATUSES.map((s) => ({ value: s, label: t(`status.${s}`) })) }
			]}
			makeRow={(v, id, old) => {
				const zone = ZONES.find((z) => z.id === v.zone) ?? ZONES[0];
				return { ...old, ...v, id, at: v.at ? new Date(v.at).toISOString() : old?.at, fee: zone.fee };
			}}
			summary={
				<>
					<Cell title={t('callouts.sum.week')} className="sm:col-span-1">
						<div className="grid gap-[3px]" style={{ gridTemplateColumns: '3.2rem repeat(7, minmax(0, 1fr))' }} role="img" aria-label={t('callouts.sum.weekAlt')}>
							<span></span>
							{Array.from({ length: 7 }, (_, d) => (
								<span key={d} className="text-center text-[10px] text-muted">
									{dayLabel(d)}
								</span>
							))}
							{TECHS.map((n, ti) => (
								<div key={n} className="contents">
									<span className="self-center truncate text-[11px] text-muted">{n}</span>
									{stat.grid[ti].map((v, d) => (
										<span key={d} className="num grid h-6 place-items-center text-[10px] font-semibold" style={{ background: v ? `color-mix(in oklab, var(--viz-1) ${Math.min(38, 14 + v * 8)}%, var(--surface))` : 'var(--viz-grid)', color: v ? 'var(--fg)' : 'transparent' }}>
											{v || '.'}
										</span>
									))}
								</div>
							))}
						</div>
					</Cell>
					<Cell title={t('callouts.sum.zones')}>
						<HBars data={stat.zones} format={(v) => formatRupiahShort(v, intl)} />
					</Cell>
					<Cell title={t('callouts.sum.done')}>
						<div className="flex items-center gap-4">
							<Ring value={stat.ratio} tone={1} ariaLabel={t('callouts.sum.doneAlt')}>
								<span>{`${Math.round(stat.ratio * 100)}%`}</span>
							</Ring>
							<p className="text-sm text-muted">{t('callouts.sum.doneText', { n: stat.done })}</p>
						</div>
					</Cell>
				</>
			}
		/>
	);
}
