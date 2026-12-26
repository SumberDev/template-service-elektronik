/** Laci samping berbasis <dialog> (Esc menutup, fokus terkunci). Penuh lebar di HP. */
import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';
import { t } from '../i18n/index.js';

export default function Drawer({ open, onClose, title, children, footer }) {
	const ref = useRef(null);
	const id = useId();
	const closeRef = useRef(onClose);
	useEffect(() => {
		closeRef.current = onClose;
	});
	useEffect(() => {
		const d = ref.current;
		if (!d) return;
		if (open && !d.open) d.showModal();
		else if (!open && d.open) d.close();
		if (!open) return;
		const root = document.documentElement;
		root.style.overflow = 'hidden';
		return () => {
			root.style.overflow = '';
		};
	}, [open]);
	useEffect(() => {
		const d = ref.current;
		return () => {
			if (d?.open) d.close();
		};
	}, []);
	return (
		<dialog
			ref={ref}
			aria-labelledby={id}
			className="m-0 mr-0 ml-auto h-dvh max-h-dvh w-full max-w-md border-l-2 border-fg bg-surface p-0 text-fg backdrop:bg-black/50"
			onClose={() => closeRef.current?.()}
			onClick={(e) => {
				if (e.target === ref.current) closeRef.current?.();
			}}
		>
			{open && (
				<div className="flex h-dvh flex-col">
					<header className="flex items-start justify-between gap-3 border-b border-fg px-5 py-4">
						<h2 id={id} className="text-2xl leading-tight font-medium">
							{title}
						</h2>
						<button type="button" className="-mr-2 grid size-10 shrink-0 place-items-center text-muted hover:text-fg" aria-label={t('action.close')} onClick={() => closeRef.current?.()}>
							<X className="size-5" aria-hidden="true" />
						</button>
					</header>
					<div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
					{footer && <footer className="flex flex-wrap justify-end gap-2 border-t border-line px-5 py-3">{footer}</footer>}
				</div>
			)}
		</dialog>
	);
}
