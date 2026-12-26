/**
 * Panel mengambang: sidebar bergaris yang melayang dengan jarak dari tepi layar.
 * Desktop (>= 1024px): bisa diciutkan. Mobile/tablet: drawer. data-testid="sidebar" + data-state WAJIB.
 */
import { useLocation } from 'react-router';
import { X, Globe, LogOut } from 'lucide-react';
import { Mark } from '../../routes/landing/Nav.jsx';
import AppLink from '../components/AppLink.jsx';
import { NAV } from '../config/nav.js';
import { ui, useUi } from '../stores/ui.js';
import { t } from '../i18n/index.js';
import { link, stripBase } from '../utils/paths.js';

export default function Sidebar() {
	const { pathname } = useLocation();
	const { desktop, mobileOpen, sidebarState } = useUi();
	const current = stripBase(pathname);
	const isActive = (href) => (href === '/dashboard' ? current === href : current === href || current.startsWith(`${href}/`));

	return (
		<>
			{mobileOpen && !desktop && (
				<button type="button" className="fixed inset-0 z-40 bg-black/50 lg:hidden" aria-label={t('a11y.closeMenu')} onClick={() => ui.closeMobile()}></button>
			)}

			<aside
				id="app-sidebar"
				data-testid="sidebar"
				data-state={sidebarState}
				inert={!desktop && !mobileOpen}
				aria-label={t('a11y.sidebar')}
				className={`fixed top-3 bottom-3 left-3 z-50 flex w-72 max-w-[85vw] flex-col border border-fg bg-surface transition-[translate,width] duration-300 ease-[var(--ease-spring)] ${
					mobileOpen ? 'translate-x-0 shadow-[8px_8px_0_0_rgba(0,0,0,0.18)]' : '-translate-x-[110%]'
				} lg:sticky lg:top-4 lg:z-30 lg:m-4 lg:mr-0 lg:h-[calc(100dvh-2rem)] lg:w-64 lg:translate-x-0 lg:shadow-none lg:sidebar-collapsed:w-[4.5rem]`}
			>
				<div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-fg px-3 lg:sidebar-collapsed:justify-center lg:sidebar-collapsed:px-0">
					<AppLink href={link('/dashboard')} className="flex min-w-0 items-center gap-2.5" aria-label={t('brand.name')}>
						<Mark className="size-9" />
						<span className="min-w-0 leading-tight lg:sidebar-collapsed:sr-only">
							<span className="block truncate font-display text-lg font-medium">{t('brand.name')}</span>
							<span className="block font-mono text-[10px] tracking-[0.16em] text-muted uppercase">{t('sidebar.tag')}</span>
						</span>
					</AppLink>
					<button type="button" className="grid size-10 place-items-center text-muted hover:text-fg lg:hidden" aria-label={t('a11y.closeMenu')} onClick={() => ui.closeMobile()}>
						<X className="size-5" aria-hidden="true" />
					</button>
				</div>

				<nav className="flex-1 overflow-y-auto py-2" aria-label={t('a11y.mainNav')}>
					<ul className="grid grid-cols-1">
						{NAV.map((item) => {
							const active = isActive(item.href);
							const Icon = item.icon;
							return (
								<li key={item.href}>
									<AppLink
										href={link(item.href)}
										title={t(item.label)}
										aria-current={active ? 'page' : undefined}
										className={`spring group relative flex h-12 items-center gap-3 border-l-4 px-3 text-sm font-semibold lg:sidebar-collapsed:justify-center lg:sidebar-collapsed:px-0 ${
											active ? 'border-accent bg-fg text-page' : 'border-transparent text-fg hover:bg-surface-2'
										}`}
									>
										<span className={`w-5 shrink-0 font-mono text-[10px] lg:sidebar-collapsed:hidden ${active ? 'text-page/70' : 'text-muted'}`}>{item.code}</span>
										<Icon className="size-[18px] shrink-0" aria-hidden="true" />
										<span className="min-w-0 flex-1 truncate lg:sidebar-collapsed:sr-only">{t(item.label)}</span>
									</AppLink>
								</li>
							);
						})}
					</ul>
				</nav>

				<div className="shrink-0 border-t border-fg">
					<AppLink href={link('/')} className="flex h-11 items-center gap-3 px-4 text-sm text-muted hover:bg-surface-2 hover:text-fg lg:sidebar-collapsed:justify-center lg:sidebar-collapsed:px-0" title={t('sidebar.site')}>
						<Globe className="size-[18px] shrink-0" aria-hidden="true" />
						<span className="truncate lg:sidebar-collapsed:sr-only">{t('sidebar.site')}</span>
					</AppLink>
					<AppLink href={link('/login')} className="flex h-11 items-center gap-3 border-t border-line px-4 text-sm text-muted hover:bg-surface-2 hover:text-fg lg:sidebar-collapsed:justify-center lg:sidebar-collapsed:px-0" title={t('navbar.logout')}>
						<LogOut className="size-[18px] shrink-0" aria-hidden="true" />
						<span className="truncate lg:sidebar-collapsed:sr-only">{t('navbar.logout')}</span>
					</AppLink>
				</div>
			</aside>
		</>
	);
}
