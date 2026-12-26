/** Kerangka dashboard "Panel Mengambang": sidebar bergaris melayang di atas latar panggung, tanpa topbar terpisah. */
import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import Sidebar from './Sidebar.jsx';
import Navbar from './Navbar.jsx';
import { ui } from '../stores/ui.js';
import { t } from '../i18n/index.js';

export default function AppShell() {
	const { pathname } = useLocation();

	useEffect(() => {
		ui.closeMobile();
	}, [pathname]);

	useEffect(() => {
		const onKey = (e) => {
			if (e.key === 'Escape' && ui.mobileOpen) ui.closeMobile();
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, []);

	return (
		<div className="min-h-dvh bg-stage">
			<a href="#main" className="sr-only z-[60] bg-fg text-page focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-4 focus:py-2">
				{t('a11y.skipToContent')}
			</a>
			<div className="flex min-h-dvh">
				<Sidebar />
				<div className="flex min-w-0 flex-1 flex-col px-3 pt-3 pb-8 sm:px-5 lg:px-6 lg:pt-4">
					<Navbar />
					<main id="main" className="mt-5 flex-1">
						<div className="mx-auto w-full max-w-[1280px]">
							<Suspense fallback={null}>
								<Outlet />
							</Suspense>
						</div>
					</main>
				</div>
			</div>
		</div>
	);
}
