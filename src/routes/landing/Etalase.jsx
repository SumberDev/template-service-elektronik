import { useState } from 'react';
import { Plus, Check, X, ChevronUp } from 'lucide-react';
import { Section, Photo, PRICES } from './parts.jsx';
import Button from '../../lib/components/Button.jsx';
import { t, tm } from '../../lib/i18n/index.js';
import { formatRupiah } from '../../lib/utils/format.js';

const CAT_PHOTO = { tv: 'foto-03', dapur: 'foto-01', audio: 'foto-05', kipas: 'foto-02', rumah: 'foto-03' };
/** Potongan berbeda per kategori supaya foto yang sama tidak terasa berulang. */
const CAT_CROP = {
	tv: { transform: 'scale(1.05)', transformOrigin: '30% 40%' },
	dapur: { transform: 'scale(1.9)', transformOrigin: '15% 25%' },
	audio: { transform: 'scale(1.4)', transformOrigin: '80% 60%' },
	kipas: { transform: 'scale(1.7)', transformOrigin: '70% 30%' },
	rumah: { transform: 'scale(2.1)', transformOrigin: '85% 80%' }
};

export default function Etalase({ plan, onToggle }) {
	const cats = tm('landing.menu.cats');
	const [active, setActive] = useState(0);
	const cat = cats[active];
	return (
		<Section id="layanan" n={2} label={t('landing.menu.label')} labelledBy="menu-title" className="pb-16 lg:pb-24">
			<div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
				<h2 id="menu-title" className="max-w-[24ch] text-[clamp(1.8rem,3.6vw,3rem)] leading-[1.1] text-balance">
					{t('landing.menu.title')}
				</h2>
				<p className="max-w-[46ch] text-muted">{t('landing.menu.lead')}</p>
			</div>

			<div role="tablist" aria-label={t('landing.menu.tabs')} className="mt-8 flex gap-0 overflow-x-auto border-b border-fg [scrollbar-width:thin]">
				{cats.map((c, i) => (
					<button
						key={c.id}
						role="tab"
						type="button"
						id={`tab-${c.id}`}
						aria-selected={i === active}
						aria-controls={`panel-${c.id}`}
						tabIndex={i === active ? 0 : -1}
						onClick={() => setActive(i)}
						onKeyDown={(e) => {
							if (e.key === 'ArrowRight') setActive((i + 1) % cats.length);
							if (e.key === 'ArrowLeft') setActive((i + cats.length - 1) % cats.length);
						}}
						className={`spring -mb-px shrink-0 border border-b-0 px-4 py-3 text-sm font-semibold whitespace-nowrap ${
							i === active ? 'border-fg bg-fg text-page' : 'border-transparent text-muted hover:text-fg'
						}`}
					>
						{c.name}
					</button>
				))}
			</div>

			<div role="tabpanel" id={`panel-${cat.id}`} aria-labelledby={`tab-${cat.id}`} className="grid grid-cols-1 gap-0 border-x border-b border-fg lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
				<figure className="relative m-0 border-b border-line lg:border-r lg:border-b-0">
					<div className="aspect-[3/2] overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[22rem]">
						<Photo name={CAT_PHOTO[cat.id]} alt={cat.photoAlt} sizes="(min-width: 1024px) 38vw, 100vw" style={CAT_CROP[cat.id]} />
					</div>
					<figcaption className="absolute inset-x-0 bottom-0 bg-fg/90 px-4 py-3 text-sm text-page">{cat.blurb}</figcaption>
				</figure>
				<ul className="m-0 grid list-none grid-cols-1 p-0">
					{cat.items.map((it) => {
						const picked = plan.includes(it.id);
						return (
							<li key={it.id} className="flex items-start gap-3 border-b border-line p-4 last:border-b-0 sm:gap-4 sm:p-5">
								<div className="min-w-0 flex-1">
									<div className="flex items-baseline gap-2">
										<h3 className="font-sans text-base font-semibold">{it.name}</h3>
										<span className="leader hidden sm:block" aria-hidden="true"></span>
										<span className="num ml-auto shrink-0 font-display text-xl font-medium sm:ml-0">{formatRupiah(PRICES[it.id])}</span>
									</div>
									<p className="mt-1 text-sm text-muted">{`${it.time}. ${it.note}`}</p>
								</div>
								<button
									type="button"
									onClick={() => onToggle(it.id)}
									aria-pressed={picked}
									aria-label={`${picked ? t('landing.menu.remove') : t('landing.menu.add')}: ${it.name}`}
									className={`spring grid size-11 shrink-0 place-items-center border ${picked ? 'border-primary bg-primary text-primary-fg' : 'border-fg text-fg hover:bg-fg hover:text-page'}`}
								>
									{picked ? <Check className="size-5" aria-hidden="true" /> : <Plus className="size-5" aria-hidden="true" />}
								</button>
							</li>
						);
					})}
				</ul>
			</div>
			<p className="mt-3 text-sm text-muted">{t('landing.menu.foot')}</p>
		</Section>
	);
}

/** Rencana kunjungan: panel lengket di pojok. */
export function PlanTray({ plan, onToggle, onClear, onBook }) {
	const [open, setOpen] = useState(false);
	const cats = tm('landing.menu.cats');
	const all = cats.flatMap((c) => c.items);
	const picked = plan.map((id) => all.find((i) => i.id === id)).filter(Boolean);
	if (picked.length === 0) return null;
	const total = picked.reduce((s, i) => s + PRICES[i.id], 0);
	return (
		<aside aria-label={t('landing.plan.title')} className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-fg bg-page shadow-[0_-8px_0_-4px_rgba(0,0,0,0.08)] sm:inset-x-auto sm:right-4 sm:bottom-4 sm:w-[22rem] sm:border-2">
			<div className="flex items-center gap-3 px-4 py-3">
				<button type="button" className="flex min-w-0 flex-1 items-center gap-2 text-left" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
					<ChevronUp className={`size-4 shrink-0 transition ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
					<span className="min-w-0">
						<span className="block text-xs font-semibold tracking-wide text-muted uppercase">{t('landing.plan.title')}</span>
						<span className="block truncate text-sm font-semibold">{t('landing.plan.count', { n: picked.length })}</span>
					</span>
				</button>
				<div className="shrink-0 text-right">
					<span className="block text-[11px] text-muted">{t('landing.plan.from')}</span>
					<span className="num font-display text-lg leading-none font-medium">{formatRupiah(total)}</span>
				</div>
				<Button size="sm" variant="accent" className="rounded-[2px]" onClick={onBook}>
					{t('landing.plan.book')}
				</Button>
			</div>
			{open && (
				<div className="border-t border-line px-4 pb-3">
					<ul className="max-h-40 overflow-y-auto">
						{picked.map((i) => (
							<li key={i.id} className="flex items-center gap-2 border-b border-line py-2 text-sm last:border-b-0">
								<span className="min-w-0 flex-1 truncate">{i.name}</span>
								<span className="num text-muted">{formatRupiah(PRICES[i.id])}</span>
								<button type="button" className="grid size-8 place-items-center text-muted hover:text-fg" aria-label={`${t('landing.menu.remove')}: ${i.name}`} onClick={() => onToggle(i.id)}>
									<X className="size-4" aria-hidden="true" />
								</button>
							</li>
						))}
					</ul>
					<button type="button" className="mt-2 text-sm font-medium text-primary underline-offset-4 hover:underline" onClick={onClear}>
						{t('landing.plan.clear')}
					</button>
				</div>
			)}
		</aside>
	);
}
