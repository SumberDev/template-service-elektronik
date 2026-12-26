/**
 * Kartu KPI. <Stat label={t('kpi.revenue')} value={formatRupiah(x)} delta={0.124} icon={Wallet} hint={t('kpi.vsLastMonth')} />
 * delta = rasio (0.12 = +12%). invert=true kalau turun itu bagus (mis. komplain).
 */
import { TrendingUp, TrendingDown } from 'lucide-react';
import { formatPercent } from '../utils/format.js';
import { i18n } from '../i18n/index.js';

/** @param {{ label: string, value: string, delta?: number, hint?: string, icon?: any, invert?: boolean, className?: string }} props */
export default function Stat({ label, value, delta, hint, icon: Icon, invert = false, className = '' }) {
	const good = delta == null ? true : invert ? delta <= 0 : delta >= 0;
	return (
		<div className={`min-w-0 rounded-[var(--radius-card)] border border-line bg-surface p-5  ${className}`}>
			<div className="flex items-start justify-between gap-3">
				<p className="text-sm font-medium text-muted">{label}</p>
				{Icon && (
					<span className="grid size-9 shrink-0 place-items-center rounded-[2px] bg-primary-soft text-primary-soft-fg">
						<Icon className="size-[18px]" aria-hidden="true" />
					</span>
				)}
			</div>
			<p className="mt-2 text-2xl font-bold tracking-tight text-fg tabular-nums">{value}</p>
			{(delta != null || hint) && (
				<p className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-muted">
					{delta != null && (
						<span className={`inline-flex items-center gap-0.5 font-semibold ${good ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
							{delta >= 0 ? <TrendingUp className="size-3.5" aria-hidden="true" /> : <TrendingDown className="size-3.5" aria-hidden="true" />}
							{delta >= 0 ? '+' : ''}
							{formatPercent(delta, i18n.intl)}
						</span>
					)}
					{hint && <span>{hint}</span>}
				</p>
			)}
		</div>
	);
}
