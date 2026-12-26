import { useState } from 'react';
import Modal from '../../lib/components/Modal.jsx';
import Button from '../../lib/components/Button.jsx';
import Input from '../../lib/components/Input.jsx';
import Select from '../../lib/components/Select.jsx';
import Textarea from '../../lib/components/Textarea.jsx';
import { PRICES } from './parts.jsx';
import { t, tm } from '../../lib/i18n/index.js';
import { toast } from '../../lib/stores/toast.js';
import { formatRupiah } from '../../lib/utils/format.js';

export default function BookingModal({ open, onClose, plan }) {
	const [f, setF] = useState({ name: '', phone: '', device: 'tv', slot: 0, mode: 'bengkel', note: '' });
	const [errors, setErrors] = useState({});
	const [done, setDone] = useState(false);
	const all = tm('landing.menu.cats').flatMap((c) => c.items);
	const picked = plan.map((id) => all.find((i) => i.id === id)).filter(Boolean);
	const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));

	function close() {
		onClose();
		setTimeout(() => setDone(false), 300);
	}
	function submit(e) {
		e.preventDefault();
		const next = {};
		if (f.name.trim().length < 3) next.name = t('validation.name');
		if (!/^08\d{8,11}$/.test(f.phone.replace(/[\s-]/g, ''))) next.phone = t('validation.phone');
		setErrors(next);
		if (Object.keys(next).length) return;
		setDone(true);
		toast.success(t('landing.book.toast'));
	}

	return (
		<Modal
			open={open}
			onClose={close}
			title={done ? t('landing.book.doneTitle') : t('landing.book.title')}
			size="md"
			footer={
				done ? (
					<Button className="rounded-[2px]" onClick={close}>
						{t('action.close')}
					</Button>
				) : (
					<>
						<Button variant="outline" className="rounded-[2px]" onClick={close}>
							{t('action.cancel')}
						</Button>
						<Button type="submit" form="booking-form" className="rounded-[2px]">
							{t('landing.book.submit')}
						</Button>
					</>
				)
			}
		>
			{done ? (
				<div className="grid gap-3">
					<p>{t('landing.book.doneText', { name: f.name.trim() })}</p>
					<p data-i18n-ignore className="border border-dashed border-fg p-3 font-mono text-sm">
						{t('landing.book.ticket')}: <strong data-i18n-ignore>TKT-2437</strong>
					</p>
					<p className="text-sm text-muted">{t('landing.book.demoNote')}</p>
				</div>
			) : (
				<form id="booking-form" className="grid grid-cols-1 gap-4" onSubmit={submit} noValidate>
					{picked.length > 0 && (
						<div className="border border-line bg-surface-2 p-3 text-sm">
							<p className="font-semibold">{t('landing.plan.title')}</p>
							<ul className="mt-1 grid gap-0.5">
								{picked.map((i) => (
									<li key={i.id} className="flex justify-between gap-3">
										<span className="min-w-0 truncate">{i.name}</span>
										<span className="num text-muted">{formatRupiah(PRICES[i.id])}</span>
									</li>
								))}
							</ul>
						</div>
					)}
					<Input label={t('landing.book.name')} value={f.name} onChange={set('name')} autoComplete="name" required error={errors.name} />
					<Input label={t('landing.book.phone')} value={f.phone} onChange={set('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="0812-3456-7890" required error={errors.phone} />
					<Select label={t('landing.book.device')} value={f.device} onChange={set('device')} options={tm('landing.book.devices')} />
					<Select label={t('landing.book.mode')} value={f.mode} onChange={set('mode')} options={tm('landing.book.modes')} />
					<Select label={t('landing.book.slot')} value={f.slot} onChange={set('slot')} options={tm('landing.book.slots').map((label, value) => ({ value, label }))} />
					<Textarea label={t('landing.book.note')} value={f.note} onChange={set('note')} rows={3} placeholder={t('landing.book.notePh')} />
				</form>
			)}
		</Modal>
	);
}
