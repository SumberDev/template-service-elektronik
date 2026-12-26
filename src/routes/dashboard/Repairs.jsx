import { useMemo, useState } from 'react';
import ManagePage, { Cell, StatusBadge, Segments } from '../../lib/components/ManagePage.jsx';
import { HBars, VIZ } from '../../lib/charts/Viz.jsx';
import { makeRepairs, DEVICE_TYPES } from '../../lib/data/shop.js';
import { t, i18n } from '../../lib/i18n/index.js';
import { formatRupiah, formatRupiahShort } from '../../lib/utils/format.js';

const STATUSES = ['didiagnosa', 'dikerjakan', 'tunggu_part', 'selesai'];
const APPROVALS = ['waiting', 'approved', 'rejected'];
const TECHS = ['Hasan', 'Joko', 'Wahyu', 'Dika'];

export default function Repairs() {
	const [rows, setRows] = useState(() => makeRepairs(32, 23));
	const intl = i18n.intl;
	const stat = useMemo(() => {
		const status = STATUSES.map((s, i) => ({ label: t(`status.${s}`), value: rows.filter((r) => r.status === s).length, color: [VIZ[3], VIZ[0], VIZ[2], VIZ[1]][i] }));
		const sum = (a) => rows.filter((r) => r.approval === a).reduce((x, r) => x + r.estimate, 0);
		const money = APPROVALS.map((a) => ({ label: t(`approval.${a}`), value: sum(a) }));
		const techs = TECHS.map((n) => ({ label: n, value: rows.filter((r) => r.tech === n && r.status !== 'selesai').length }));
		return { status, money, techs };
	}, [rows]);
	const device = (r) => `${t(`device.${r.type}`)} ${r.brand} ${r.spec}`;
	const approvalTone = { approved: 'approved', waiting: 'waiting', rejected: 'rejected' };

	return (
		<ManagePage
			title={t('nav.repairs')}
			addLabel={t('repairs.add')}
			rows={rows}
			setRows={setRows}
			idPrefix="SRV"
			rowName={(r) => r.id}
			searchKeys={['id', 'customer', 'diagnosis', 'tech']}
			filter={{ key: 'status', label: t('manage.filterStatus'), allLabel: t('manage.all'), options: STATUSES.map((s) => ({ value: s, label: t(`status.${s}`) })) }}
			columns={[
				{ key: 'id', label: t('repairs.col.id'), sortable: true },
				{ key: 'type', label: t('repairs.col.device') },
				{ key: 'diagnosis', label: t('repairs.col.diagnosis'), hideBelow: 'sm' },
				{ key: 'estimate', label: t('repairs.col.estimate'), sortable: true, align: 'right' },
				{ key: 'approval', label: t('repairs.col.approval'), hideBelow: 'md' },
				{ key: 'status', label: t('repairs.col.status') },
				{ key: 'tech', label: t('repairs.col.tech'), hideBelow: 'lg', sortable: true }
			]}
			cell={(r, c) => {
				if (c.key === 'id') return <span className="font-mono text-xs whitespace-nowrap">{r.id}</span>;
				if (c.key === 'type') return (<><span className="block font-medium">{device(r)}</span><span className="block text-xs text-muted">{r.customer}</span></>);
				if (c.key === 'estimate') return <span className="num whitespace-nowrap">{formatRupiah(r.estimate)}</span>;
				if (c.key === 'approval') return <StatusBadge code={approvalTone[r.approval]} />;
				if (c.key === 'status') return <StatusBadge code={r.status} />;
				return r[c.key];
			}}
			fields={[
				{ key: 'customer', label: t('intake.col.customer'), required: true },
				{ key: 'type', label: t('intake.col.device'), options: DEVICE_TYPES.map((k) => ({ value: k, label: t(`device.${k}`) })) },
				{ key: 'brand', label: t('intake.f.brand'), required: true },
				{ key: 'spec', label: t('intake.f.spec') },
				{ key: 'diagnosis', label: t('repairs.col.diagnosis'), required: true, wide: true },
				{ key: 'estimate', label: t('repairs.col.estimate'), type: 'number', required: true },
				{ key: 'tech', label: t('repairs.col.tech'), options: TECHS.map((n) => ({ value: n, label: n })) },
				{ key: 'approval', label: t('repairs.col.approval'), options: APPROVALS.map((a) => ({ value: a, label: t(`approval.${a}`) })) },
				{ key: 'status', label: t('repairs.col.status'), options: STATUSES.map((s) => ({ value: s, label: t(`status.${s}`) })) }
			]}
			makeRow={(v, id, old) => ({ days: 0, ...old, ...v, id })}
			summary={
				<>
					<Cell title={t('repairs.sum.stage')}>
						<Segments items={stat.status} />
					</Cell>
					<Cell title={t('repairs.sum.money')}>
						<HBars data={stat.money} format={(v) => formatRupiahShort(v, intl)} />
					</Cell>
					<Cell title={t('repairs.sum.load')}>
						<HBars data={stat.techs} />
					</Cell>
				</>
			}
		/>
	);
}
