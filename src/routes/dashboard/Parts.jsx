import { useMemo, useState } from 'react';
import ManagePage, { Cell } from '../../lib/components/ManagePage.jsx';
import Badge from '../../lib/components/Badge.jsx';
import { HBars, Ring } from '../../lib/charts/Viz.jsx';
import { makeComponents } from '../../lib/data/shop.js';
import { t, i18n } from '../../lib/i18n/index.js';
import { formatRupiah, formatRupiahShort } from '../../lib/utils/format.js';

const CATS = ['resistor', 'kapasitor', 'ic', 'fuse', 'mosfet', 'flyback', 'trafo', 'dioda', 'pemanas', 'kabel', 'led', 'lainnya'];

export default function Parts() {
	const [rows, setRows] = useState(() => makeComponents(31));
	const intl = i18n.intl;
	const stat = useMemo(() => {
		const low = rows.filter((r) => r.stock < r.min);
		const byCat = CATS.map((c) => ({ label: t(`cat.${c}`), value: rows.filter((r) => r.category === c).reduce((s, r) => s + r.stock * r.price, 0) }))
			.sort((a, b) => b.value - a.value)
			.slice(0, 4);
		return { low, byCat, healthy: rows.length ? 1 - low.length / rows.length : 1 };
	}, [rows]);

	return (
		<ManagePage
			title={t('nav.parts')}
			addLabel={t('parts.add')}
			rows={rows}
			setRows={setRows}
			idPrefix="K"
			rowName={(r) => r.name}
			searchKeys={['id', 'name', 'drawer']}
			pageSize={12}
			filter={{ key: 'category', label: t('parts.col.category'), allLabel: t('manage.all'), options: CATS.map((c) => ({ value: c, label: t(`cat.${c}`) })) }}
			columns={[
				{ key: 'id', label: t('parts.col.id'), sortable: true, hideBelow: 'sm' },
				{ key: 'name', label: t('parts.col.name'), sortable: true },
				{ key: 'category', label: t('parts.col.category'), hideBelow: 'lg' },
				{ key: 'stock', label: t('parts.col.stock'), sortable: true, align: 'right' },
				{ key: 'price', label: t('parts.col.price'), sortable: true, align: 'right', hideBelow: 'md' },
				{ key: 'drawer', label: t('parts.col.drawer'), hideBelow: 'md', sortable: true }
			]}
			cell={(r, c) => {
				if (c.key === 'id') return <span className="font-mono text-xs whitespace-nowrap">{r.id}</span>;
				if (c.key === 'name') return <span className="font-medium">{r.name}</span>;
				if (c.key === 'category') return t(`cat.${r.category}`);
				if (c.key === 'stock')
					return (
						<span className="inline-flex items-center justify-end gap-2">
							{r.stock < r.min && <Badge tone="danger">{t('parts.low')}</Badge>}
							<span className="num font-semibold">{r.stock}</span>
							<span className="num text-xs text-muted">{`/ ${r.min}`}</span>
						</span>
					);
				if (c.key === 'price') return <span className="num whitespace-nowrap">{formatRupiah(r.price)}</span>;
				if (c.key === 'drawer') return <span className="font-mono text-xs">{r.drawer}</span>;
				return r[c.key];
			}}
			fields={[
				{ key: 'name', label: t('parts.col.name'), required: true, wide: true },
				{ key: 'category', label: t('parts.col.category'), options: CATS.map((c) => ({ value: c, label: t(`cat.${c}`) })) },
				{ key: 'drawer', label: t('parts.col.drawer'), required: true, initial: 'A-01' },
				{ key: 'stock', label: t('parts.col.stock'), type: 'number', required: true, initial: 10 },
				{ key: 'min', label: t('parts.f.min'), type: 'number', required: true, initial: 5 },
				{ key: 'price', label: t('parts.col.price'), type: 'number', required: true }
			]}
			makeRow={(v, id, old) => ({ ...old, ...v, id })}
			summary={
				<>
					<Cell title={t('parts.sum.low')}>
						<ul className="grid gap-1.5 text-sm">
							{stat.low.slice(0, 4).map((r) => (
								<li key={r.id} className="flex items-center justify-between gap-3">
									<span className="min-w-0 truncate">{r.name}</span>
									<span className="num shrink-0 font-semibold text-stamp">{`${r.stock}/${r.min}`}</span>
								</li>
							))}
							{stat.low.length === 0 && <li className="text-muted">{t('parts.sum.none')}</li>}
						</ul>
					</Cell>
					<Cell title={t('parts.sum.value')}>
						<HBars data={stat.byCat} format={(v) => formatRupiahShort(v, intl)} />
					</Cell>
					<Cell title={t('parts.sum.health')}>
						<div className="flex items-center gap-4">
							<Ring value={stat.healthy} ariaLabel={t('parts.sum.healthAlt')}>
								<span>{`${Math.round(stat.healthy * 100)}%`}</span>
							</Ring>
							<p className="text-sm text-muted">{t('parts.sum.healthText', { n: stat.low.length })}</p>
						</div>
					</Cell>
				</>
			}
		/>
	);
}
