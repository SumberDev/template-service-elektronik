/** Bagian bersama landing: penanda titik uji (TP), foto, ilustrasi cadangan, data harga. */
import { asset } from '../../lib/utils/paths.js';

/** Harga (Rp) per id layanan. Nama dan keterangan ada di i18n `landing.menu.cats`. */
export const PRICES = {
	'tv-mati': 150000,
	'tv-backlight': 285000,
	'tv-garis': 220000,
	'tv-suara': 95000,
	'rc-panas': 65000,
	'rc-elemen': 110000,
	'st-elemen': 55000,
	'st-uap': 70000,
	'sp-pecah': 85000,
	'sp-mati': 95000,
	'sp-bt': 70000,
	'sp-jack': 45000,
	'kp-kapasitor': 45000,
	'kp-belit': 140000,
	'kp-saklar': 40000,
	'ph-z1': 15000,
	'ph-z2': 25000,
	'ph-z3': 40000
};

export const PHOTOS = {
	'foto-01': { w: 1280, h: 847 },
	'foto-02': { w: 1280, h: 853 },
	'foto-03': { w: 1280, h: 870 },
	'foto-05': { w: 1280, h: 853 }
};

/** Foto dengan srcset 800/1280, rasio asli, malas dimuat kecuali eager. */
export function Photo({ name, alt, sizes = '(min-width: 1024px) 40vw, 100vw', eager = false, className = '', style }) {
	const { w, h } = PHOTOS[name];
	return (
		<img
			src={asset(`/photos/${name}.webp`)}
			srcSet={`${asset(`/photos/${name}-800.webp`)} 800w, ${asset(`/photos/${name}.webp`)} 1280w`}
			sizes={sizes}
			width={w}
			height={h}
			alt={alt}
			loading={eager ? undefined : 'lazy'}
			decoding="async"
			fetchPriority={eager ? 'high' : undefined}
			className={`photo block h-full w-full object-cover ${className}`}
			style={style}
		/>
	);
}

/** Label titik uji: kotak gelap TPn + keterangan mono. */
export function Tp({ n, children, className = '' }) {
	return (
		<p className={`flex items-center gap-2.5 font-mono text-[11px] font-medium tracking-[0.18em] text-muted uppercase ${className}`}>
			<span className="bg-fg px-1.5 py-0.5 text-page">{`TP${n}`}</span>
			<span>{children}</span>
		</p>
	);
}

/** Pembungkus bagian: garis jalur tembaga ganda dengan via di kiri. */
export function Section({ id, n, label, className = '', inner = '', children, labelledBy }) {
	return (
		<section id={id} aria-labelledby={labelledBy} className={`relative scroll-mt-14 ${className}`}>
			<div className="relative border-t border-fg">
				<span className="absolute top-[3px] left-0 right-0 border-t border-line" aria-hidden="true"></span>
				<span className="absolute -top-[5px] left-4 size-[11px] rounded-full border-2 border-primary bg-page sm:left-6 lg:left-10" aria-hidden="true"></span>
			</div>
			<div className={`mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10 ${inner}`}>
				<Tp n={n} className="pt-6">
					{label}
				</Tp>
				{children}
			</div>
		</section>
	);
}

/** Ilustrasi rice cooker statis (cadangan saat WebGL mati / sebelum 3D siap). Warna dari token. */
export function CookerArt({ className = '' }) {
	return (
		<svg viewBox="0 0 400 340" className={`mx-auto block h-full w-full max-w-[520px] ${className}`} aria-hidden="true">
			<defs>
				<linearGradient id="ck-body" x1="0" x2="1" y1="0" y2="0">
					<stop offset="0" stopColor="#cfcbc1" />
					<stop offset="0.22" stopColor="#fbf9f4" />
					<stop offset="0.6" stopColor="#f1eee6" />
					<stop offset="1" stopColor="#bdb9ae" />
				</linearGradient>
				<linearGradient id="ck-lid" x1="0" x2="1" y1="0" y2="0">
					<stop offset="0" stopColor="#d6d2c8" />
					<stop offset="0.28" stopColor="#ffffff" />
					<stop offset="0.7" stopColor="#f0ede5" />
					<stop offset="1" stopColor="#c4c0b5" />
				</linearGradient>
				<linearGradient id="ck-pod" x1="0" x2="1" y1="0" y2="0">
					<stop offset="0" stopColor="var(--primary)" stopOpacity="0.8" />
					<stop offset="0.55" stopColor="var(--primary)" />
					<stop offset="1" stopColor="var(--primary)" stopOpacity="0.75" />
				</linearGradient>
				<linearGradient id="ck-refl" x1="0" x2="0" y1="0" y2="1">
					<stop offset="0" stopColor="#fff" stopOpacity="0.38" />
					<stop offset="1" stopColor="#fff" stopOpacity="0" />
				</linearGradient>
				<clipPath id="ck-clip">
					<ellipse cx="200" cy="278" rx="166" ry="25" />
				</clipPath>
				<radialGradient id="ck-shadow" cx="0.5" cy="0.5" r="0.5">
					<stop offset="0" stopColor="#000" stopOpacity="0.4" />
					<stop offset="1" stopColor="#000" stopOpacity="0" />
				</radialGradient>
			</defs>
			{/* podium */}
			<ellipse cx="200" cy="294" rx="170" ry="30" fill="var(--primary)" opacity="0.7" />
			<ellipse cx="200" cy="284" rx="170" ry="30" fill="url(#ck-pod)" />
			<ellipse cx="200" cy="284" rx="165" ry="26" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
			<ellipse cx="150" cy="270" rx="90" ry="9" fill="#fff" opacity="0.12" />
			<ellipse cx="200" cy="278" rx="112" ry="16" fill="url(#ck-shadow)" />
			{/* pantulan di podium */}
			<g clipPath="url(#ck-clip)" opacity="0.55">
				<path d="M110 280 C104 332 100 362 100 392 L300 392 C300 362 296 332 290 280 Z" fill="url(#ck-refl)" />
			</g>
			{/* kabel */}
			<path d="M200 252 C200 270 214 284 250 286 C290 288 316 280 332 270" fill="none" stroke="#24282a" strokeWidth="4" strokeLinecap="round" />
			{/* gagang D, menempel ke badan */}
			<path d="M100 134 C62 134 62 190 100 190" fill="none" stroke="#24282a" strokeWidth="9" strokeLinecap="round" />
			<path d="M300 134 C338 134 338 190 300 190" fill="none" stroke="#24282a" strokeWidth="9" strokeLinecap="round" />
			<rect x="94" y="128" width="12" height="12" rx="3" fill="#24282a" />
			<rect x="94" y="184" width="12" height="12" rx="3" fill="#24282a" />
			<rect x="294" y="128" width="12" height="12" rx="3" fill="#24282a" />
			<rect x="294" y="184" width="12" height="12" rx="3" fill="#24282a" />
			{/* badan */}
			<path d="M112 274 C104 226 100 192 100 160 L100 122 L300 122 L300 160 C300 192 296 226 288 274 C250 282 150 282 112 274 Z" fill="url(#ck-body)" stroke="#bdb9ae" />
			<path d="M120 150 C118 190 120 228 126 262" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
			<rect x="104" y="270" width="192" height="6" rx="3" fill="#b9bdbb" />
			{/* tutup */}
			<path d="M100 122 C100 84 130 44 200 40 C270 44 300 84 300 122 Z" fill="url(#ck-lid)" stroke="#bdb9ae" />
			<path d="M118 100 C124 76 146 56 172 50" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
			<rect x="96" y="118" width="208" height="7" rx="3.5" fill="#b9bdbb" />
			<rect x="150" y="32" width="100" height="10" rx="3" fill="#24282a" />
			<path d="M178 32 C178 20 222 20 222 32 Z" fill="var(--accent)" />
			<rect x="186" y="34" width="28" height="4" rx="2" fill="#24282a" />
			{/* kait tutup */}
			<rect x="180" y="116" width="40" height="18" rx="4" fill="#24282a" />
			<circle cx="200" cy="125" r="3.5" fill="var(--accent)" />
			{/* panel kontrol */}
			<rect x="146" y="166" width="108" height="56" rx="3" fill="#2b3033" />
			<rect x="170" y="172" width="60" height="13" rx="2" fill="#0d1412" />
			<rect x="175" y="176" width="50" height="5" rx="1" fill="#7fe3b4" />
			<circle cx="170" cy="204" r="8" fill="var(--accent)" />
			<circle cx="200" cy="204" r="8" fill="var(--primary)" />
			<circle cx="230" cy="204" r="8" fill="#b9bdbb" />
			<circle cx="160" cy="216" r="1.8" fill="#ff7a5c" />
			<circle cx="168" cy="216" r="1.8" fill="#7fe3b4" />
			<circle cx="232" cy="216" r="1.8" fill="#7fe3b4" />
			<circle cx="240" cy="216" r="1.8" fill="#7fe3b4" />
		</svg>
	);
}
