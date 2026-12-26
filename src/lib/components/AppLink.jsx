/**
 * Link internal yang menerima href hasil link() (sudah berisi base path) dan bernavigasi tanpa reload
 * lewat React Router. Href non-internal ("#faq", mailto:, https://sumberdev.com) dirender sebagai <a> biasa.
 * Href internal dipertahankan persis (dengan garis miring akhir) supaya sama dengan hasil build statis.
 *   <AppLink href={link('/dashboard/orders')} className="...">{t('nav.orders')}</AppLink>
 */
import { useNavigate } from 'react-router';
import { toRoute } from '../utils/paths.js';

export default function AppLink({ href, children, onClick, ...rest }) {
	const navigate = useNavigate();
	const to = toRoute(href);
	const handle = (e) => {
		onClick?.(e);
		if (to == null || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target === '_blank') return;
		e.preventDefault();
		navigate(to);
	};
	return (
		<a href={href} onClick={handle} {...rest}>
			{children}
		</a>
	);
}
