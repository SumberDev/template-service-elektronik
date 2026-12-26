import { useState } from 'react';
import { MailCheck } from 'lucide-react';
import Button from '../../lib/components/Button.jsx';
import Input from '../../lib/components/Input.jsx';
import AppLink from '../../lib/components/AppLink.jsx';
import { Tp } from '../landing/parts.jsx';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

export default function ForgotPassword() {
	const [email, setEmail] = useState('');
	const [sent, setSent] = useState(false);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	/** @param {import('react').FormEvent} e */
	async function submit(e) {
		e.preventDefault();
		const err = /^\S+@\S+\.\S+$/.test(email) ? '' : t('validation.email');
		setError(err);
		if (err) return;
		setLoading(true);
		await new Promise((r) => setTimeout(r, 600));
		setLoading(false);
		setSent(true);
	}

	return (
		<>
			<title>{`${t('auth.forgot.title')} · ${t('brand.name')}`}</title>
			<Tp n={0}>{t('auth.forgot.tag')}</Tp>
			<h1 className="mt-5 text-[clamp(2.2rem,6vw,3.6rem)] leading-[1.02] text-balance">{t('auth.forgot.title')}</h1>
			{sent ? (
				<div className="mt-8 border border-fg p-5" role="status">
					<MailCheck className="size-6 text-primary" aria-hidden="true" />
					<p className="mt-3 font-semibold">{t('auth.forgot.sentTitle')}</p>
					<p className="mt-1 text-muted">{t('auth.forgot.sentText', { email })}</p>
				</div>
			) : (
				<>
					<p className="mt-4 max-w-[40ch] text-muted">{t('auth.forgot.subtitle')}</p>
					<form className="mt-10 grid grid-cols-1 gap-7" onSubmit={submit} noValidate>
						<Input line label={t('form.email')} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required error={error} />
						<Button type="submit" size="lg" block loading={loading} className="rounded-[2px]">
							{t('auth.forgot.submit')}
						</Button>
					</form>
				</>
			)}
			<p className="mt-8 text-sm">
				<AppLink href={link('/login')} className="font-semibold text-primary underline underline-offset-4">
					{t('auth.forgot.back')}
				</AppLink>
			</p>
		</>
	);
}
