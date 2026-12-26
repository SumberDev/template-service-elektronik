import AppLink from '../../lib/components/AppLink.jsx';
import { Mark } from './Nav.jsx';
import { t, tm } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

export default function Footer() {
	const hours = tm('landing.visit.hours');
	return (
		<footer className="border-t border-fg bg-stage">
			<div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-10">
				<div>
					<p className="flex items-center gap-2.5 font-display text-xl font-medium">
						<Mark />
						{t('brand.name')}
					</p>
					<p className="mt-3 max-w-[30ch] text-sm text-muted">{t('footer.tagline')}</p>
				</div>
				<div>
					<h2 className="font-sans text-xs font-semibold tracking-[0.14em] text-muted uppercase">{t('footer.address')}</h2>
					<p className="mt-3 text-sm">{t('landing.visit.address')}</p>
					<p className="num mt-2 text-sm">{t('landing.visit.phone')}</p>
					<p className="mt-2 text-sm text-muted">{t('footer.social')}</p>
				</div>
				<div>
					<h2 className="font-sans text-xs font-semibold tracking-[0.14em] text-muted uppercase">{t('footer.hours')}</h2>
					<ul className="mt-3 grid grid-cols-1 gap-1 text-sm">
						{hours.map((h) => (
							<li key={h.day} className="flex justify-between gap-4">
								<span>{h.day}</span>
								<span className="num text-muted">{h.time}</span>
							</li>
						))}
					</ul>
				</div>
				<div>
					<h2 className="font-sans text-xs font-semibold tracking-[0.14em] text-muted uppercase">{t('footer.staff')}</h2>
					<AppLink href={link('/login')} className="mt-3 inline-flex min-h-10 items-center text-sm font-medium text-primary underline underline-offset-4">
						{t('footer.staffLink')}
					</AppLink>
				</div>
			</div>
			<div className="border-t border-line">
				<div className="mx-auto flex w-full max-w-[1320px] flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-muted sm:px-6 lg:px-10">
					<p>{t('footer.copy')}</p>
					<a href="https://sumberdev.com" className="underline underline-offset-4 hover:text-fg">
						{t('footer.credit')}
					</a>
				</div>
			</div>
		</footer>
	);
}
