import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Section, Photo } from './parts.jsx';
import { t, tm } from '../../lib/i18n/index.js';
import { formatRupiah } from '../../lib/utils/format.js';

const COSTS = [65000, 285000, 45000, 120000, 55000];

export default function Reviews() {
	const items = tm('landing.reviews.items');
	const [i, setI] = useState(0);
	const [hold, setHold] = useState(false);
	const n = items.length;

	useEffect(() => {
		if (hold || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const id = window.setInterval(() => setI((v) => (v + 1) % n), 7500);
		return () => clearInterval(id);
	}, [hold, n]);

	const r = items[i];
	return (
		<Section id="ulasan" n={5} label={t('landing.reviews.label')} labelledBy="rev-title" className="pb-16 lg:pb-24">
			<h2 id="rev-title" className="mt-3 max-w-[24ch] text-[clamp(1.8rem,3.6vw,3rem)] leading-[1.1] text-balance">
				{t('landing.reviews.title')}
			</h2>
			<div
				className="mt-8 grid grid-cols-1 border border-fg lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
				onMouseEnter={() => setHold(true)}
				onMouseLeave={() => setHold(false)}
				onFocus={() => setHold(true)}
				onBlur={() => setHold(false)}
			>
				<div className="flex flex-col justify-between gap-8 p-5 sm:p-8 lg:border-r lg:border-fg">
					<blockquote key={i} className="m-0 animate-[sd-rise_0.5s_var(--ease-spring)]" aria-live={hold ? 'polite' : 'off'}>
						<p className="font-display text-[clamp(1.4rem,2.6vw,2.2rem)] leading-[1.3] text-pretty">{`“${r.quote}”`}</p>
						<footer className="mt-5 text-sm text-muted">
							<span className="font-semibold text-fg">{r.name}</span>
							{`, ${r.area}`}
						</footer>
					</blockquote>
					<div className="flex items-center gap-3">
						<button type="button" className="spring grid size-11 place-items-center border border-fg hover:bg-fg hover:text-page" aria-label={t('landing.reviews.prev')} onClick={() => setI((v) => (v + n - 1) % n)}>
							<ArrowLeft className="size-5" aria-hidden="true" />
						</button>
						<button type="button" className="spring grid size-11 place-items-center border border-fg hover:bg-fg hover:text-page" aria-label={t('landing.reviews.next')} onClick={() => setI((v) => (v + 1) % n)}>
							<ArrowRight className="size-5" aria-hidden="true" />
						</button>
						<span className="num font-mono text-xs text-muted">{`${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`}</span>
					</div>
				</div>
				<div className="grid grid-cols-1 border-t border-fg sm:grid-cols-2 lg:border-t-0 lg:grid-cols-1">
					<div className="relative aspect-[3/2] overflow-hidden sm:aspect-auto lg:aspect-[3/2]">
						<Photo name="foto-02" alt={t('landing.reviews.photoAlt')} sizes="(min-width: 1024px) 28vw, 50vw" style={{ transform: 'scale(1.8)', transformOrigin: '20% 70%' }} />
					</div>
					<dl className="m-0 grid grid-cols-[auto_1fr] content-start gap-x-4 gap-y-2 p-5 text-sm">
						<dt className="text-muted">{t('landing.reviews.item')}</dt>
						<dd className="m-0 font-medium">{r.item}</dd>
						<dt className="text-muted">{t('landing.reviews.issue')}</dt>
						<dd className="m-0">{r.issue}</dd>
						<dt className="text-muted">{t('landing.reviews.cost')}</dt>
						<dd className="num m-0 font-semibold">{formatRupiah(COSTS[i])}</dd>
						<dt className="text-muted">{t('landing.reviews.time')}</dt>
						<dd className="m-0">{r.time}</dd>
						<dd className="col-span-2 m-0 mt-2">
							<span className="stamp">{t('landing.reviews.stamp')}</span>
						</dd>
					</dl>
				</div>
			</div>
		</Section>
	);
}
