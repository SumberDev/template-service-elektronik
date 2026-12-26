import { Plus } from 'lucide-react';
import { Section } from './parts.jsx';
import { t, tm } from '../../lib/i18n/index.js';

export default function Faq() {
	const items = tm('landing.faq.items');
	return (
		<Section id="tanya" n={7} label={t('landing.faq.label')} labelledBy="faq-title" className="pb-20 lg:pb-28">
			<div className="mt-3 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
				<h2 id="faq-title" className="max-w-[14ch] text-[clamp(1.8rem,3.6vw,3rem)] leading-[1.1] text-balance">
					{t('landing.faq.title')}
				</h2>
				<div className="border-t border-fg">
					{items.map((it) => (
						<details key={it.q} className="group border-b border-line">
							<summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-medium [&::-webkit-details-marker]:hidden">
								{it.q}
								<Plus className="size-5 shrink-0 transition-transform duration-300 ease-[var(--ease-spring)] group-open:rotate-45" aria-hidden="true" />
							</summary>
							<p className="max-w-[60ch] pb-5 text-muted">{it.a}</p>
						</details>
					))}
				</div>
			</div>
		</Section>
	);
}
