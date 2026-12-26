/** Tata letak auth "Editorial Polos": satu kolom sempit, sapaan tipografis besar, tanpa panel warna. */
import { Suspense } from 'react';
import { Outlet } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { Mark } from '../landing/Nav.jsx';
import AppLink from '../../lib/components/AppLink.jsx';
import ThemeToggle from '../../lib/layout/ThemeToggle.jsx';
import LangToggle from '../../lib/layout/LangToggle.jsx';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

export default function AuthLayout() {
	return (
		<div className="flex min-h-dvh flex-col bg-page">
			<header className="border-b border-fg">
				<div className="mx-auto flex h-14 w-full max-w-5xl items-center gap-2 px-4 sm:px-6">
					<AppLink href={link('/')} className="mr-auto flex min-w-0 items-center gap-2.5" aria-label={t('auth.backToSite')}>
						<Mark />
						<span className="truncate font-display text-xl font-medium">{t('brand.name')}</span>
					</AppLink>
					<LangToggle />
					<ThemeToggle />
				</div>
			</header>
			<main id="main" className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-5 py-12 sm:px-6 sm:py-16">
				<Suspense fallback={null}>
					<Outlet />
				</Suspense>
			</main>
			<footer className="border-t border-line">
				<div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-muted sm:px-6">
					<AppLink href={link('/')} className="inline-flex min-h-8 items-center gap-1.5 font-medium text-fg underline underline-offset-4">
						<ArrowLeft className="size-3.5" aria-hidden="true" />
						{t('auth.backToSite')}
					</AppLink>
					<p>{t('auth.demoNote')}</p>
				</div>
			</footer>
		</div>
	);
}
