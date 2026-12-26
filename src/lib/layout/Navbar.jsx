/** Kepala konten dashboard (bukan topbar): tombol sidebar, breadcrumb, tema, bahasa, profil. data-testid="sidebar-toggle" WAJIB. */
import { Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import Breadcrumb from './Breadcrumb.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import LangToggle from './LangToggle.jsx';
import { ui, useUi } from '../stores/ui.js';
import { t } from '../i18n/index.js';
import { initials } from '../utils/format.js';

const userName = 'Hasan Prasetyo';

export default function Navbar() {
	const { desktop, collapsed, mobileOpen } = useUi();
	return (
		<div className="flex min-h-11 items-center gap-1 sm:gap-2">
			<button
				type="button"
				data-testid="sidebar-toggle"
				className="spring grid size-11 shrink-0 place-items-center border border-fg bg-surface text-fg"
				aria-controls="app-sidebar"
				aria-expanded={desktop ? !collapsed : mobileOpen}
				aria-label={t('a11y.toggleSidebar')}
				onClick={() => ui.toggleSidebar()}
			>
				<Menu className="size-5 lg:hidden" aria-hidden="true" />
				<PanelLeftClose className="hidden size-5 lg:block lg:sidebar-collapsed:hidden" aria-hidden="true" />
				<PanelLeftOpen className="hidden size-5 lg:sidebar-collapsed:block" aria-hidden="true" />
			</button>
			<Breadcrumb className="flex-1 pl-2" />
			<LangToggle />
			<ThemeToggle />
			<span className="ml-1 grid size-10 shrink-0 place-items-center bg-fg text-xs font-bold text-page" title={userName} role="img" aria-label={`${t('navbar.profile')}: ${userName}`}>
				{initials(userName)}
			</span>
		</div>
	);
}
