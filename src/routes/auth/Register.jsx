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

export default function Register() {
	const goto = useGoto();
	const [form, setForm] = useState({ name: '', email: '', password: '' });
	const [agree, setAgree] = useState(false);
	const [loading, setLoading] = useState(false);
	const [errors, setErrors] = useState(/** @type {Record<string, string>} */ ({}));
	const field = (key) => ({ value: form[key], onChange: (e) => setForm((f) => ({ ...f, [key]: e.target.value })) });

	/** @param {import('react').FormEvent} e */
	async function submit(e) {
		e.preventDefault();
		const next = {};
		if (form.name.trim().length < 3) next.name = t('validation.name');
		if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = t('validation.email');
		if (form.password.length < 8) next.password = t('validation.minPassword', { min: 8 });
		if (!agree) next.agree = t('validation.agree');
		setErrors(next);
		if (Object.keys(next).length) return;
		setLoading(true);
		await new Promise((r) => setTimeout(r, 700));
		setLoading(false);
		toast.success(t('auth.register.success'));
		goto(link('/dashboard'));
	}

	return (
		<>
			<title>{`${t('auth.register.title')} · ${t('brand.name')}`}</title>
			<Tp n={0}>{t('auth.register.tag')}</Tp>
			<h1 className="mt-5 text-[clamp(2.2rem,6vw,3.6rem)] leading-[1.02] text-balance">{t('auth.register.title')}</h1>
			<p className="mt-4 max-w-[40ch] text-muted">{t('auth.register.subtitle')}</p>
			<form className="mt-10 grid grid-cols-1 gap-7" onSubmit={submit} noValidate>
				<Input line label={t('form.name')} autoComplete="name" required error={errors.name} {...field('name')} />
				<Input line label={t('form.email')} type="email" autoComplete="email" required error={errors.email} {...field('email')} />
				<Input line label={t('form.password')} type="password" autoComplete="new-password" required hint={t('auth.register.passwordHint')} error={errors.password} {...field('password')} />
				<div>
					<Checkbox checked={agree} onChange={(e) => setAgree(e.target.checked)} label={t('auth.register.agree')} />
					{errors.agree && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.agree}</p>}
				</div>
				<Button type="submit" size="lg" block loading={loading} className="rounded-[2px]">
					{t('auth.register.submit')}
				</Button>
			</form>
			<p className="mt-8 text-sm text-muted">
				{t('auth.register.haveAccount')}{' '}
				<AppLink href={link('/login')} className="font-semibold text-primary underline underline-offset-4">
					{t('auth.register.login')}
				</AppLink>
			</p>
		</>
	);
}
