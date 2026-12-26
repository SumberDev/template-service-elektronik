/** Halaman 404 (rute "*"). Server statis melayani 200.html untuk alamat tak dikenal, lalu React Router merender ini. */
import Button from '../lib/components/Button.jsx';
import { Tp } from './landing/parts.jsx';
import { t } from '../lib/i18n/index.js';
import { link } from '../lib/utils/paths.js';

export default function NotFound() {
	return (
		<main id="main" className="grid min-h-dvh place-items-center px-6 py-16">
			<title>{`${t('error.notFound')} · ${t('brand.name')}`}</title>
			<div className="max-w-md">
				<Tp n={404}>{t('brand.name')}</Tp>
				<h1 className="mt-5 text-5xl leading-tight">{t('error.notFound')}</h1>
				<p className="mt-3 text-muted">{t('error.description')}</p>
				<div className="mt-8 flex flex-wrap gap-3">
					<Button href={link('/')} className="rounded-[2px]">
						{t('error.home')}
					</Button>
				</div>
			</div>
		</main>
	);
}
