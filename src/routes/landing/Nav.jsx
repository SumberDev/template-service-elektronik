import { LogIn } from 'lucide-react';
import AppLink from '../../lib/components/AppLink.jsx';
import Button from '../../lib/components/Button.jsx';
import ThemeToggle from '../../lib/layout/ThemeToggle.jsx';
import LangToggle from '../../lib/layout/LangToggle.jsx';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

export function Mark({ className = 'size-8' }) {
	return (
		<span className={`grid shrink-0 place-items-center bg-primary text-primary-fg ${className}`} aria-hidden="true">
			<svg viewBox="0 0 24 24" className="size-[68%]" fill="none" stroke="currentColor" strokeWidth="2">
				<path d="M3 17h6l3-9h4" strokeLinecap="square" />
				<circle cx="19" cy="8" r="2.4" />
				<circle cx="3.6" cy="17" r="1.2" fill="currentColor" />
			</svg>
		</span>
	);
}

const LINKS = [
	['#layanan', 'landing.nav.services'],
	['#info', 'landing.nav.info'],
	['#galeri', 'landing.nav.gallery'],
	['#ulasan', 'landing.nav.reviews'],
	['#lokasi', 'landing.nav.visit'],
	['#tanya', 'landing.nav.faq']
];

export default function Nav({ onBook }) {
	return (
		<header className="sticky top-0 z-40 border-b border-fg bg-page">
			<div className="mx-auto flex h-14 w-full max-w-[1320px] items-center gap-2 px-4 sm:px-6 lg:px-10">
				<AppLink href={link('/')} className="mr-auto flex min-w-0 items-center gap-2.5 lg:mr-6" aria-label={t('brand.name')}>
					<Mark />
					<span className="truncate font-display text-xl font-medium tracking-tight">
						{t('brand.short')}
						<span className="hidden sm:inline">{` ${t('brand.rest')}`}</span>
					</span>
				</AppLink>
				<nav aria-label={t('a11y.mainNav')} className="mr-auto hidden items-center lg:flex">
					{LINKS.map(([href, key]) => (
						<a key={href} href={href} className="inline-flex h-10 items-center px-3 text-sm font-medium text-muted transition hover:text-fg">
							{t(key)}
						</a>
					))}
				</nav>
				<LangToggle />
				<ThemeToggle />
				<AppLink
					href={link('/login')}
					className="inline-flex size-10 shrink-0 items-center justify-center gap-1.5 text-sm font-medium text-muted transition hover:text-fg sm:w-auto sm:px-2"
					aria-label={t('landing.nav.staff')}
				>
					<LogIn className="size-[18px]" aria-hidden="true" />
					<span className="hidden sm:inline">{t('landing.nav.staffShort')}</span>
				</AppLink>
				<Button size="md" variant="accent" className="rounded-[2px] px-3 sm:px-4" onClick={onBook}>
					{t('landing.nav.book')}
				</Button>
			</div>
		</header>
	);
}
