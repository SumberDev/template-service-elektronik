import { useState } from 'react';
import Button from '../../lib/components/Button.jsx';
import Input from '../../lib/components/Input.jsx';
import Checkbox from '../../lib/components/Checkbox.jsx';
import AppLink from '../../lib/components/AppLink.jsx';
import { Tp } from '../landing/parts.jsx';
import { toast } from '../../lib/stores/toast.js';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';
import { useGoto } from '../../lib/utils/navigation.js';

export default function Login() {
	const goto = useGoto();
	const [email, setEmail] = useState('hasan@hasanelektronik.id');
	const [password, setPassword] = useState('solder123');
	const [remember, setRemember] = useState(true);
	const [loading, setLoading] = useState(false);
	const [errors, setErrors] = useState(/** @type {Record<string, string>} */ ({}));

	/** @param {import('react').FormEvent} e */
	async function submit(e) {
		e.preventDefault();
		const next = {};
		if (!/^\S+@\S+\.\S+$/.test(email)) next.email = t('validation.email');
		if (password.length < 6) next.password = t('validation.minPassword', { min: 6 });
		setErrors(next);
		if (Object.keys(next).length) return;
		setLoading(true);
		await new Promise((r) => setTimeout(r, 600));
		setLoading(false);
		toast.success(t('auth.login.success'));
		goto(link('/dashboard'));
	}

	return (
		<>
			<title>{`${t('auth.login.title')} · ${t('brand.name')}`}</title>
			<Tp n={0}>{t('auth.login.tag')}</Tp>
			<h1 className="mt-5 text-[clamp(2.2rem,6vw,3.6rem)] leading-[1.02] text-balance">{t('auth.login.title')}</h1>
			<p className="mt-4 max-w-[40ch] text-muted">{t('auth.login.subtitle')}</p>

			<form className="mt-10 grid grid-cols-1 gap-7" onSubmit={submit} noValidate>
				<Input line label={t('form.email')} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required error={errors.email} />
				<Input line label={t('form.password')} type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required error={errors.password} />
				<div className="flex flex-wrap items-center justify-between gap-3">
					<Checkbox checked={remember} onChange={(e) => setRemember(e.target.checked)} label={t('auth.login.remember')} />
					<AppLink href={link('/forgot-password')} className="inline-flex min-h-10 items-center text-sm font-medium text-primary underline underline-offset-4">
						{t('auth.login.forgot')}
					</AppLink>
				</div>
				<Button type="submit" size="lg" block loading={loading} className="rounded-[2px]">
					{t('auth.login.submit')}
				</Button>
			</form>

			<p className="mt-8 text-sm text-muted">
				{t('auth.login.noAccount')}{' '}
				<AppLink href={link('/register')} className="font-semibold text-primary underline underline-offset-4">
					{t('auth.login.register')}
				</AppLink>
			</p>
		</>
	);
}
