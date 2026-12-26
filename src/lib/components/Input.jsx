/**
 * Input teks berlabel (terkontrol).
 * <Input label={t('form.email')} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
 * Mendukung: hint, error, ikon kiri (komponen lucide-react), type password (dengan tombol lihat).
 */
import { useId, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { t } from '../i18n/index.js';

/** @param {{ label?: string, value?: any, type?: string, id?: string, hint?: string, error?: string, icon?: any, className?: string, inputClassName?: string, [key: string]: any }} props */
export default function Input({ label, type = 'text', id: idProp, hint, error, icon: Icon, line = false, className = '', inputClassName = '', ...rest }) {
	const uid = useId();
	const id = idProp ?? uid;
	const [reveal, setReveal] = useState(false);
	const actualType = type === 'password' && reveal ? 'text' : type;
	const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

	return (
		<div className={`flex flex-col gap-1.5 ${className}`}>
			{label && (
				<label htmlFor={id} className={`font-medium text-fg ${line ? 'font-mono text-[11px] tracking-[0.16em] uppercase' : 'text-sm'}`}>
					{label}
					{rest.required && (
						<span className="text-red-600 dark:text-red-400" aria-hidden="true">
							{' *'}
						</span>
					)}
				</label>
			)}
			<div className="relative">
				{Icon && <Icon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />}
				<input
					id={id}
					type={actualType}
					aria-invalid={error ? 'true' : undefined}
					aria-describedby={describedBy}
					className={`w-full min-w-0 text-fg transition outline-none disabled:opacity-60 ${
						line
							? `h-12 border-0 border-b-2 bg-transparent px-0 text-lg placeholder:text-muted/70 focus:border-primary ${error ? 'border-red-500' : 'border-fg'}`
							: `h-10 rounded-[2px] border bg-surface px-3 text-sm placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/30 ${error ? 'border-red-500' : 'border-line'}`
					} ${Icon ? 'pl-9' : ''} ${type === 'password' ? 'pr-10' : ''} ${inputClassName}`}
					{...rest}
				/>
				{type === 'password' && (
					<button
						type="button"
						className="absolute top-1/2 right-1.5 grid size-8 -translate-y-1/2 place-items-center rounded-[2px] text-muted hover:bg-surface-2 hover:text-fg"
						aria-label={reveal ? t('form.hidePassword') : t('form.showPassword')}
						aria-pressed={reveal}
						onClick={() => setReveal((v) => !v)}
					>
						{reveal ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
					</button>
				)}
			</div>
			{error ? (
				<p id={`${id}-error`} className="text-xs text-red-600 dark:text-red-400">
					{error}
				</p>
			) : hint ? (
				<p id={`${id}-hint`} className="text-xs text-muted">
					{hint}
				</p>
			) : null}
		</div>
	);
}
