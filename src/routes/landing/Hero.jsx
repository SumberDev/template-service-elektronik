import ThreeCanvas from '../../lib/three/ThreeCanvas.jsx';
import Button from '../../lib/components/Button.jsx';
import { Tp, CookerArt } from './parts.jsx';
import { t, tm } from '../../lib/i18n/index.js';

const loadScene = () => import('../../lib/three/scenes/cooker.js');
const HOURS = [2, 5, 7, 4, 2, 3, 5, 4, 3, 1];
const NOW = 2;

export default function Hero({ onBook }) {
	const benches = tm('landing.hero.benches');
	const max = Math.max(...HOURS);
	return (
		<section aria-labelledby="hero-title" className="relative">
			<div className="mx-auto w-full max-w-[1320px] px-4 pt-8 sm:px-6 lg:px-10 lg:pt-12">
				<Tp n={1}>{t('landing.hero.eyebrow')}</Tp>
				<h1 id="hero-title" className="mt-4 max-w-[22ch] text-[clamp(2.1rem,5.4vw,4.4rem)] leading-[1.04] font-medium text-balance">
					{t('landing.hero.title')}
				</h1>
			</div>

			<div className="mx-auto mt-8 w-full max-w-[1320px] px-4 pb-14 sm:px-6 lg:px-10 lg:pb-20">
				<div className="grid grid-cols-1 border border-fg bg-stage lg:grid-cols-[minmax(0,3.6fr)_minmax(0,4.8fr)_minmax(0,3.2fr)]">
					<div className="flex flex-col justify-center gap-6 p-5 sm:p-7 lg:border-r lg:border-line">
						<div>
							<p className="text-lg leading-relaxed text-fg">{t('landing.hero.lead')}</p>
							<div className="mt-6 flex flex-wrap gap-3">
								<Button size="lg" className="rounded-[2px]" onClick={onBook}>
									{t('landing.hero.book')}
								</Button>
								<Button size="lg" variant="outline" className="rounded-[2px] border-fg" href="#layanan">
									{t('landing.hero.prices')}
								</Button>
							</div>
						</div>
						<p className="border-t border-line pt-4 text-sm text-muted">{t('landing.hero.hours')}</p>
					</div>

					<div className="grid-paper relative min-h-[300px] border-y border-line sm:min-h-[380px] lg:min-h-[460px] lg:border-y-0">
						<div className="absolute inset-0">
							<ThreeCanvas load={loadScene} label={t('landing.hero.visual')} className="size-full" startDelay={3500} fallback={<CookerArt className="p-6" />} />
						</div>
					</div>

					<div className="grid grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-1 lg:border-l lg:border-line">
						<div className="border-t border-line p-5 sm:border-r sm:p-6 lg:border-r-0 lg:border-t-0">
							<h2 className="font-sans text-xs font-semibold tracking-[0.14em] text-muted uppercase">{t('landing.hero.benchTitle')}</h2>
							<ul className="mt-3 grid grid-cols-3 gap-1.5">
								{benches.map((b) => (
									<li
										key={b.code}
										className={`flex min-h-[3.4rem] flex-col justify-between border p-1.5 text-xs leading-tight ${
											b.busy ? 'border-primary bg-primary-soft text-primary-soft-fg' : 'border-dashed border-muted/60 text-muted'
										}`}
									>
										<span className="font-mono font-semibold">{b.code}</span>
										<span className="truncate">{b.label}</span>
									</li>
								))}
							</ul>
							<p className="mt-3 text-sm">{t('landing.hero.benchNote')}</p>
						</div>
						<div className="border-t border-line p-5 sm:p-6">
							<h2 className="font-sans text-xs font-semibold tracking-[0.14em] text-muted uppercase">{t('landing.hero.busyTitle')}</h2>
							<div className="mt-3 flex h-20 items-end gap-1" role="img" aria-label={t('landing.hero.busyAlt')}>
								{HOURS.map((v, i) => (
									<span key={i} className="flex-1" style={{ height: `${(v / max) * 100}%`, background: i === NOW ? 'var(--viz-2)' : 'var(--viz-1)', opacity: i === NOW ? 1 : 0.75 }}></span>
								))}
							</div>
							<div className="mt-1 flex justify-between font-mono text-[10px] text-muted num">
								<span>08</span>
								<span>12</span>
								<span>17</span>
							</div>
							<p className="mt-3 text-sm">{t('landing.hero.busyNote')}</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
