/**
 * Menu sidebar dashboard. `label` = KUNCI i18n. `href` tanpa base path. `code` = nomor titik uji.
 */
import { LayoutDashboard, PackagePlus, Wrench, CircuitBoard, Truck, ReceiptText } from 'lucide-react';

export const NAV = [
	{ href: '/dashboard', label: 'nav.dashboard', icon: LayoutDashboard, code: '00' },
	{ href: '/dashboard/barang-masuk', label: 'nav.intake', icon: PackagePlus, code: '01' },
	{ href: '/dashboard/perbaikan', label: 'nav.repairs', icon: Wrench, code: '02' },
	{ href: '/dashboard/komponen', label: 'nav.parts', icon: CircuitBoard, code: '03' },
	{ href: '/dashboard/panggilan', label: 'nav.callouts', icon: Truck, code: '04' },
	{ href: '/dashboard/nota', label: 'nav.notes', icon: ReceiptText, code: '05' }
];

/** Peta href -> kunci label, dipakai breadcrumb. */
export const NAV_LABELS = Object.fromEntries(NAV.map((i) => [i.href, i.label]));
