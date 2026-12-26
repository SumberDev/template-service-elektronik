import { useEffect, useRef, useState } from 'react';
import { Section, Photo, PHOTOS } from './parts.jsx';
import { asset } from '../../lib/utils/paths.js';
import { t, tm } from '../../lib/i18n/index.js';

const NAMES = ['foto-01', 'foto-02', 'foto-03', 'foto-05'];
const POOL = 7;

/** Jejak foto: foto muncul mengikuti kursor / jari, miring, mengecil lalu memudar. Di atas judul, tidak menutupinya lama. */
function Trail({ children }) {
	const box = useRef(null);
	const pool = useRef([]);
	const [reduced, setReduced] = useState(false);

	useEffect(() => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		setReduced(mq.matches);
		const on = () => setReduced(mq.matches);
		mq.addEventListener('change', on);
		return () => mq.removeEventListener('change', on);
	}, []);

	useEffect(() => {
		const el = box.current;
		if (!el || reduced) return;
		let idx = 0;
		let lastX = -999;
		let lastY = -999;
		let visible = false;
		let timer = 0;
		let angle = 0;

		const spawn = (x, y) => {
			const node = pool.current[idx % POOL];
			idx++;
			if (!node) return;
			const tilt = (idx % 2 ? 1 : -1) * (4 + (idx % 5) * 2);
			node.style.left = `${x - 60}px`;
			node.style.top = `${y - 44}px`;
			node.animate(
				[
					{ opacity: 0, transform: `scale(0.6) rotate(${tilt}deg)` },
					{ opacity: 1, transform: `scale(1) rotate(${tilt}deg)`, offset: 0.18 },
					{ opacity: 0.9, transform: `scale(0.95) rotate(${tilt}deg)`, offset: 0.55 },
					{ opacity: 0, transform: `scale(0.55) rotate(${tilt * 1.6}deg)` }
				],
				{ duration: 1100, easing: 'ease-out' }
			);
		};

		const onMove = (e) => {
			const r = el.getBoundingClientRect();
			const x = e.clientX - r.left;
			const y = e.clientY - r.top;
			if (Math.hypot(x - lastX, y - lastY) < 90) return;
			lastX = x;
			lastY = y;
			spawn(x, y);
		};
		// Layar sentuh: berjalan sendiri pelan sepanjang lintasan lembut.
		const auto = () => {
			if (!visible) return;
			const r = el.getBoundingClientRect();
			angle += 0.9;
			spawn(r.width * (0.5 + 0.34 * Math.sin(angle)), r.height * (0.5 + 0.3 * Math.sin(angle * 1.7)));
		};
		const coarse = window.matchMedia('(pointer: coarse)').matches;
		const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
		io.observe(el);
		if (coarse) timer = window.setInterval(auto, 900);
		else el.addEventListener('pointermove', onMove);
		el.addEventListener('pointerdown', onMove);
		return () => {
			io.disconnect();
			clearInterval(timer);
			el.removeEventListener('pointermove', onMove);
			el.removeEventListener('pointerdown', onMove);
		};
	}, [reduced]);

	return (
		<div ref={box} className="relative isolate overflow-hidden border border-fg bg-stage" style={{ touchAction: 'pan-y' }}>
			{children}
			{!reduced && (
				<div className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
					{Array.from({ length: POOL }, (_, i) => {
						const name = NAMES[i % NAMES.length];
						return (
							<img
								key={i}
								ref={(n) => (pool.current[i] = n)}
								src={asset(`/photos/${name}-800.webp`)}
								width={PHOTOS[name].w / 8}
								height={PHOTOS[name].h / 8}
								alt=""
								loading="lazy"
								decoding="async"
								className="photo absolute h-[88px] w-[120px] border-2 border-page object-cover opacity-0"
							/>
						);
					})}
				</div>
			)}
		</div>
	);
}

export default function Gallery() {
	const caps = tm('landing.gallery.captions');
	return (
		<Section id="galeri" n={4} label={t('landing.gallery.label')} labelledBy="gal-title" className="pb-16 lg:pb-24">
			<div className="mt-4">
				<Trail>
					<div className="relative z-0 flex min-h-[260px] flex-col justify-center px-5 py-10 sm:px-10 lg:min-h-[320px]">
						<svg className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[42%] text-line lg:block" viewBox="0 0 400 320" preserveAspectRatio="xMaxYMid slice" fill="none" aria-hidden="true">
							<path d="M0 80H120L160 120H400M0 160H200L240 200H400M0 240H90L130 280H400" stroke="currentColor" strokeWidth="2" />
							<g fill="var(--page)" stroke="var(--fg)" strokeWidth="1.5">
								<circle cx="160" cy="120" r="7" />
								<circle cx="240" cy="200" r="7" />
								<circle cx="130" cy="280" r="7" />
							</g>
							<circle cx="160" cy="120" r="2.5" fill="var(--accent)" />
							<circle cx="240" cy="200" r="2.5" fill="var(--accent)" />
							<circle cx="130" cy="280" r="2.5" fill="var(--accent)" />
						</svg>
						<h2 id="gal-title" className="max-w-[16ch] text-[clamp(2.2rem,6vw,5rem)] leading-[1.02] text-balance">
							{t('landing.gallery.title')}
						</h2>
						<p className="mt-4 max-w-[44ch] text-muted">{t('landing.gallery.lead')}</p>
					</div>
				</Trail>
			</div>
			<ul className="m-0 mt-5 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-6 lg:gap-5">
				{NAMES.map((name, i) => (
					<li key={name} className={['sm:col-span-4', 'sm:col-span-2', 'sm:col-span-2', 'sm:col-span-4'][i]}>
						<figure className="m-0 flex h-full flex-col border border-fg">
							<div className="relative aspect-[4/3] min-h-[200px] flex-1 sm:aspect-auto">
								<div className="absolute inset-0">
									<Photo name={name} alt={caps[i].alt} sizes={i % 3 === 0 ? '(min-width: 640px) 60vw, 100vw' : '(min-width: 640px) 30vw, 100vw'} />
								</div>
							</div>
							<figcaption className="border-t border-fg px-3 py-2.5 text-sm">
								<span className="mr-2 font-mono text-xs font-semibold text-muted">{caps[i].code}</span>
								{caps[i].text}
							</figcaption>
						</figure>
					</li>
				))}
			</ul>
		</Section>
	);
}
