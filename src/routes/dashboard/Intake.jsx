import { useMemo, useState } from 'react';
import ManagePage, { Cell, StatusBadge, Segments } from '../../lib/components/ManagePage.jsx';
import { MiniBars, Ring, VIZ } from '../../lib/charts/Viz.jsx';
import { makeIntake, DEVICE_TYPES } from '../../lib/data/shop.js';
import { REF_DATE } from '../../lib/data/dummy.js';
import { t, i18n } from '../../lib/i18n/index.js';
import { formatDate } from '../../lib/utils/format.js';

const STATUSES = ['diterima', 'diperiksa', 'dikerjakan', 'selesai', 'diambil'];

export default function Intake() {
	const [rows, setRows] = useState(() => makeIntake(36, 11));
	const intl = i18n.intl;
	const stat = useMemo(() => {
		const perDay = Array.from({ length: 7 }, (_, i) => ({ label: String(i), value: 0 }));
		for (const r of rows) {
			const d = Math.floor((REF_DATE - new Date(r.receivedAt)) / 86400000);
			if (d >= 0 && d < 7) perDay[6 - d].value++;
		}
		const byType = DEVICE_TYPES.map((k, i) => ({ label: t(`device.${k}`), value: rows.filter((r) => r.type === k).length, color: [VIZ[0], VIZ[1], VIZ[2], VIZ[3], 'var(--muted)'][i] }));
		const complete = rows.filter((r) => r.accessories !== 'Tanpa kelengkapan').length;
		return { perDay, byType, complete, pct: rows.length ? complete / rows.length : 0 };
	}, [rows]);
	const device = (r) => `${t(`device.${r.type}`)} ${r.brand} ${r.spec}`;

	return (
		<ManagePage
			title={t('nav.intake')}
			addLabel={t('intake.add')}
			rows={rows}
			setRows={setRows}
			idPrefix="TKT"
			rowName={(r) => r.id}
			searchKeys={['id', 'customer', 'brand', 'complaint']}
			filter={{ key: 'status', label: t('manage.filterStatus'), allLabel: t('manage.all'), options: STATUSES.map((s) => ({ value: s, label: t(`status.${s}`) })) }}
			columns={[
				{ key: 'id', label: t('intake.col.id'), sortable: true },
				{ key: 'customer', label: t('intake.col.customer'), sortable: true },
				{ key: 'type', label: t('intake.col.device') },
				{ key: 'complaint', label: t('intake.col.complaint'), hideBelow: 'md' },
				{ key: 'accessories', label: t('intake.col.accessories'), hideBelow: 'lg' },
				{ key: 'photos', label: t('intake.col.photos'), hideBelow: 'lg', align: 'right', sortable: true },
				{ key: 'receivedAt', label: t('intake.col.date'), sortable: true, hideBelow: 'sm' },
				{ key: 'status', label: t('intake.col.status') }
			]}
			cell={(r, c) => {
				if (c.key === 'id') return <span className="font-mono text-xs whitespace-nowrap">{r.id}</span>;
				if (c.key === 'customer') return (<><span className="block font-medium">{r.customer}</span><span className="num block text-xs text-muted">{r.phone}</span></>);
				if (c.key === 'type') return device(r);
				if (c.key === 'photos') return <span className="num">{r.photos}</span>;
				if (c.key === 'receivedAt') return <span className="num whitespace-nowrap">{formatDate(r.receivedAt, 'medium', intl)}</span>;
				if (c.key === 'status') return <StatusBadge code={r.status} />;
				return r[c.key];
			}}
			fields={[
				{ key: 'customer', label: t('intake.col.customer'), required: true },
				{ key: 'phone', label: t('form.phone'), required: true },
				{ key: 'type', label: t('intake.col.device'), options: DEVICE_TYPES.map((k) => ({ value: k, label: t(`device.${k}`) })) },
				{ key: 'brand', label: t('intake.f.brand'), required: true },
				{ key: 'spec', label: t('intake.f.spec') },
				{ key: 'status', label: t('intake.col.status'), options: STATUSES.map((s) => ({ value: s, label: t(`status.${s}`) })) },
				{ key: 'complaint', label: t('intake.col.complaint'), type: 'textarea', required: true, wide: true },
				{ key: 'accessories', label: t('intake.col.accessories'), wide: true, initial: 'Remote, kabel power' },
				{ key: 'photos', label: t('intake.col.photos'), type: 'number', initial: 2 }
			]}
			makeRow={(v, id, old) => ({ ...old, ...v, id, receivedAt: old?.receivedAt ?? REF_DATE.toISOString() })}
			summary={
				<>
					<Cell title={t('intake.sum.week')}>
						<MiniBars data={stat.perDay} highlight={6} ariaLabel={t('intake.sum.weekAlt')} />
					</Cell>
					<Cell title={t('intake.sum.types')}>
						<Segments items={stat.byType} />
					</Cell>
					<Cell title={t('intake.sum.complete')}>
						<div className="flex items-center gap-4">
							<Ring value={stat.pct} ariaLabel={t('intake.sum.completeAlt')}>
								<span>{`${Math.round(stat.pct * 100)}%`}</span>
							</Ring>
							<p className="text-sm text-muted">{t('intake.sum.completeText', { n: stat.complete, total: rows.length })}</p>
						</div>
					</Cell>
				</>
			}
		/>
	);
}
