import { MapPin, Phone, MessageCircle } from 'lucide-react';
import { Section } from './parts.jsx';
import Button from '../../lib/components/Button.jsx';
import { t, tm } from '../../lib/i18n/index.js';
import { toast } from '../../lib/stores/toast.js';

function StreetMap() {
	return (
		<svg viewBox="0 0 480 340" className="block h-auto w-full" role="img" aria-label={t('landing.visit.mapAlt')}>
			<rect width="480" height="340" fill="var(--stage)" />
			<g fill="var(--surface-2)" stroke="var(--line)">
				<rect x="20" y="20" width="120" height="80" />
				<rect x="160" y="20" width="90" height="80" />
				<rect x="270" y="20" width="190" height="80" />
				<rect x="20" y="120" width="120" height="90" />
				<rect x="270" y="120" width="80" height="90" />
				<rect x="370" y="120" width="90" height="90" />
				<rect x="20" y="230" width="230" height="90" />
				<rect x="270" y="230" width="190" height="90" />
			</g>
			<rect x="160" y="112" width="100" height="108" fill="var(--viz-1)" opacity="0.12" />
			<path d="M0 110h480M150 0v340M260 0v340M0 222h480" stroke="var(--fg)" strokeWidth="1.5" fill="none" opacity="0.35" />
			<path d="M0 110h480" stroke="var(--viz-3)" strokeWidth="6" opacity="0.5" />
			<text x="300" y="98" className="fill-muted text-[11px] font-semibold" stroke="var(--page)" strokeWidth="4" strokeLinejoin="round" paintOrder="stroke">{t('landing.visit.street')}</text>
			<g transform="translate(200 150)">
				<path d="M0 -26 C-14 -26 -22 -16 -22 -6 C-22 8 0 28 0 28 C0 28 22 8 22 -6 C22 -16 14 -26 0 -26 Z" fill="var(--accent)" stroke="var(--fg)" strokeWidth="2" />
				<circle cx="0" cy="-6" r="7" fill="var(--page)" />
			</g>
			<text x="232" y="158" className="fill-fg text-[13px] font-semibold" stroke="var(--page)" strokeWidth="4" strokeLinejoin="round" paintOrder="stroke">{t('brand.name')}</text>
			<text x="232" y="174" className="fill-muted text-[11px]" stroke="var(--page)" strokeWidth="4" strokeLinejoin="round" paintOrder="stroke">{t('landing.visit.landmark')}</text>
		</svg>
	);
}

export default function Visit({ onBook }) {
	const hours = tm('landing.visit.hours');
	return (
		<Section id="lokasi" n={6} label={t('landing.visit.label')} labelledBy="visit-title" className="pb-16 lg:pb-24">
			<h2 id="visit-title" className="mt-3 max-w-[22ch] text-[clamp(1.8rem,3.6vw,3rem)] leading-[1.1] text-balance">
				{t('landing.visit.title')}
			</h2>
			<div className="mt-8 grid grid-cols-1 border border-fg lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
				<div className="border-b border-fg lg:border-r lg:border-b-0">
					<StreetMap />
				</div>
				<div className="flex flex-col gap-6 p-5 sm:p-8">
					<address className="not-italic">
						<p className="flex items-start gap-3">
							<MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
							<span>{t('landing.visit.address')}</span>
						</p>
						<p className="mt-3 flex items-start gap-3">
							<Phone className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
							<span className="num">{t('landing.visit.phone')}</span>
						</p>
					</address>
					<table className="w-full border-collapse text-sm">
						<caption className="sr-only">{t('landing.visit.hoursCaption')}</caption>
						<tbody>
							{hours.map((h) => (
								<tr key={h.day} className="border-b border-line">
									<th scope="row" className="py-2 pr-4 text-left font-medium">
										{h.day}
									</th>
									<td className="num py-2 text-right text-muted">{h.time}</td>
								</tr>
							))}
						</tbody>
					</table>
					<div className="mt-auto flex flex-wrap gap-3">
						<Button size="lg" className="rounded-[2px]" onClick={onBook}>
							{t('landing.visit.book')}
						</Button>
						<Button size="lg" variant="outline" className="rounded-[2px] border-fg" onClick={() => toast.info(t('landing.visit.waDemo'))}>
							<MessageCircle className="size-5" aria-hidden="true" />
							{t('landing.visit.wa')}
						</Button>
					</div>
				</div>
			</div>
		</Section>
	);
}
