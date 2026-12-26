import { useMemo, useState } from 'react';
import ManagePage, { Cell, StatusBadge, Segments } from '../../lib/components/ManagePage.jsx';
import { Ring, VIZ } from '../../lib/charts/Viz.jsx';
import { makeNotes, DEVICE_TYPES } from '../../lib/data/shop.js';
import { REF_DATE } from '../../lib/data/dummy.js';
import { t, i18n } from '../../lib/i18n/index.js';
import { formatRupiah, formatRupiahShort, formatDate } from '../../lib/utils/format.js';

const STATUSES = ['lunas', 'garansi', 'belum_diambil', 'klaim'];

export default function Notes() {
	const [rows, setRows] = useState(() => makeNotes(32, 53));
	const intl = i18n.intl;
	const stat = useMemo(() => {
		const active = rows.filter((r) => new Date(r.warrantyUntil) > REF_DATE).length;
		const labor = rows.reduce((s, r) => s + r.labor, 0);
		const parts = rows.reduce((s, r) => s + r.parts, 0);
		const stale = rows.filter((r) => r.status === 'belum_diambil');
		return { active, labor, parts, stale, ratio: rows.length ? active / rows.length : 0 };
	}, [rows]);

	return (
		<ManagePage
			title={t('nav.notes')}
			addLabel={t('notes.add')}
			rows={rows}
			setRows={setRows}
			idPrefix="NTA"
			rowName={(r) => r.id}
			searchKeys={['id', 'customer', 'spec']}
			filter={{ key: 'status', label: t('manage.filterStatus'), allLabel: t('manage.all'), options: STATUSES.map((s) => ({ value: s, label: t(`status.${s}`) })) }}
			columns={[
				{ key: 'id', label: t('notes.col.id'), sortable: true, hideBelow: 'sm' },
				{ key: 'customer', label: t('notes.col.customer'), sortable: true },
				{ key: 'type', label: t('notes.col.item'), hideBelow: 'md' },
				{ key: 'labor', label: t('notes.col.labor'), sortable: true, align: 'right', hideBelow: 'lg' },
				{ key: 'parts', label: t('notes.col.parts'), sortable: true, align: 'right', hideBelow: 'lg' },
				{ key: 'total', label: t('notes.col.total'), sortable: true, align: 'right' },
				{ key: 'warrantyUntil', label: t('notes.col.warranty'), sortable: true, hideBelow: 'md' },
				{ key: 'status', label: t('notes.col.status') }
			]}
			cell={(r, c) => {
				if (c.key === 'id') return <span className="font-mono text-xs whitespace-nowrap">{r.id}</span>;
				if (c.key === 'type') return `${t(`device.${r.type}`)} ${r.spec}`;
				if (['labor', 'parts', 'total'].includes(c.key)) return <span className={`num whitespace-nowrap ${c.key === 'total' ? 'font-semibold' : ''}`}>{formatRupiah(r[c.key])}</span>;
				if (c.key === 'warrantyUntil') return <span className="num whitespace-nowrap">{formatDate(r.warrantyUntil, 'medium', intl)}</span>;
				if (c.key === 'status') return <StatusBadge code={r.status} />;
				if (c.key === 'customer') return <span className="font-medium">{r.customer}</span>;
				return r[c.key];
			}}
			fields={[
				{ key: 'customer', label: t('notes.col.customer'), required: true },
				{ key: 'type', label: t('notes.col.item'), options: DEVICE_TYPES.map((k) => ({ value: k, label: t(`device.${k}`) })) },
				{ key: 'spec', label: t('intake.f.spec') },
				{ key: 'status', label: t('notes.col.status'), options: STATUSES.map((s) => ({ value: s, label: t(`status.${s}`) })) },
				{ key: 'labor', label: t('notes.col.labor'), type: 'number', required: true },
				{ key: 'parts', label: t('notes.col.parts'), type: 'number', initial: 0 }
			]}
			makeRow={(v, id, old) => {
				const paidAt = old?.paidAt ?? REF_DATE.toISOString();
				return { ...old, ...v, id, total: Number(v.labor) + Number(v.parts), paidAt, warrantyUntil: old?.warrantyUntil ?? new Date(new Date(paidAt).getTime() + 30 * 86400000).toISOString() };
			}}
			summary={
				<>
					<Cell title={t('notes.sum.warranty')}>
						<div className="flex items-center gap-4">
							<Ring value={stat.ratio} ariaLabel={t('notes.sum.warrantyAlt')}>
								<span>{`${Math.round(stat.ratio * 100)}%`}</span>
							</Ring>
							<p className="text-sm text-muted">{t('notes.sum.warrantyText', { n: stat.active })}</p>
						</div>
					</Cell>
					<Cell title={t('notes.sum.mix')}>
						<Segments items={[{ label: t('notes.col.labor'), value: stat.labor, color: VIZ[0] }, { label: t('notes.col.parts'), value: stat.parts, color: VIZ[1] }]} format={(v) => formatRupiahShort(v, intl)} />
					</Cell>
					<Cell title={t('notes.sum.stale')}>
						<p className="num font-display text-4xl leading-none font-medium">{stat.stale.length}</p>
						<p className="mt-2 text-sm text-muted">{t('notes.sum.staleText', { total: formatRupiahShort(stat.stale.reduce((s, r) => s + r.total, 0), intl) })}</p>
					</Cell>
				</>
			}
		/>
	);
}
