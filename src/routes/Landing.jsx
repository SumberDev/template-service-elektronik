/** Website usaha untuk pelanggan: Hasan Elektronik. Urutan: etalase layanan, info bengkel, galeri, ulasan, lokasi, tanya jawab. */
import { useState } from 'react';
import Nav from './landing/Nav.jsx';
import Hero from './landing/Hero.jsx';
import Etalase, { PlanTray } from './landing/Etalase.jsx';
import DataPanels from './landing/DataPanels.jsx';
import Gallery from './landing/Gallery.jsx';
import Reviews from './landing/Reviews.jsx';
import Visit from './landing/Visit.jsx';
import Faq from './landing/Faq.jsx';
import Footer from './landing/Footer.jsx';
import BookingModal from './landing/BookingModal.jsx';
import { t } from '../lib/i18n/index.js';

export default function Landing() {
	const [plan, setPlan] = useState(/** @type {string[]} */ ([]));
	const [booking, setBooking] = useState(false);
	const toggle = (id) => setPlan((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
	const book = () => setBooking(true);

	return (
		<>
			<title>{t('landing.meta.title')}</title>
			<a href="#main" className="sr-only z-50 bg-fg text-page focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:px-4 focus:py-2">
				{t('a11y.skipToContent')}
			</a>
			<Nav onBook={book} />
			<main id="main" className={plan.length ? 'pb-20' : ''}>
				<Hero onBook={book} />
				<Etalase plan={plan} onToggle={toggle} />
				<DataPanels />
				<Gallery />
				<Reviews />
				<Visit onBook={book} />
				<Faq />
			</main>
			<Footer />
			<PlanTray plan={plan} onToggle={toggle} onClear={() => setPlan([])} onBook={book} />
			<BookingModal open={booking} onClose={() => setBooking(false)} plan={plan} />
		</>
	);
}
