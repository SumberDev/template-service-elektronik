/**
 * Kerangka halaman manajemen: judul + tombol tambah, strip ringkasan visual, tabel (cari, filter, urut, paginasi),
 * modal tambah/ubah dengan validasi, konfirmasi hapus, toast.
 */
import { useMemo, useRef, useState } from 'react';
import { Pencil, Trash2, Plus } from 'lucide-react';
import Button from './Button.jsx';
import Badge from './Badge.jsx';
import Modal from './Modal.jsx';
import Input from './Input.jsx';
import Select from './Select.jsx';
import Textarea from './Textarea.jsx';
import DataTable from './DataTable.jsx';
import { STATUS_TONE } from '../config/status.js';
import { toast } from '../stores/toast.js';
import { t } from '../i18n/index.js';

/** Sel ringkasan dengan judul kecil. */
export function Cell({ title, children, className = '' }) {
	return (
		<div className={`min-w-0 border-b border-line p-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0 ${className}`}>
			<h2 className="font-sans text-xs font-semibold tracking-[0.14em] text-muted uppercase">{title}</h2>
			<div className="mt-3">{children}</div>
		</div>
	);
}

export function StatusBadge({ code }) {
	return (
		<Badge tone={STATUS_TONE[code] ?? 'neutral'} dot>
			{t(`status.${code}`)}
		</Badge>
	);
}

/** Batang tersegmen satu baris + legenda. items: [{label, value, color}] */
export function Segments({ items, format = String }) {
	const total = items.reduce((s, i) => s + i.value, 0) || 1;
	return (
		<div>
			<div className="flex h-4 w-full overflow-hidden bg-[var(--viz-grid)]" role="img" aria-label={items.map((i) => `${i.label} ${i.value}`).join(', ')}>
				{items.map((i) => (
					<span key={i.label} style={{ width: `${(i.value / total) * 100}%`, background: i.color }}></span>
				))}
			</div>
			<ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
				{items.map((i) => (
					<li key={i.label} className="flex items-center gap-1.5">
						<span className="size-2.5 shrink-0" style={{ background: i.color }} aria-hidden="true"></span>
						<span className="min-w-0 flex-1 truncate text-muted">{i.label}</span>
						<span className="num font-semibold">{format(i.value)}</span>
					</li>
				))}
			</ul>
		</div>
	);
}

/**
 * @param {{ title: string, rows: any[], setRows: Function, columns: any[], searchKeys: string[], cell: Function,
 *   filter?: { key: string, label: string, options: {value:string,label:string}[] }, fields: any[], makeRow: (v:any, id:string)=>any,
 *   idPrefix: string, rowName: (r:any)=>string, summary: import('react').ReactNode, addLabel: string }} props
 */
export default function ManagePage({ title, rows, setRows, columns, searchKeys, cell, filter, fields, makeRow, idPrefix, rowName, summary, addLabel, pageSize = 10 }) {
	const [filterValue, setFilterValue] = useState('all');
	const [editing, setEditing] = useState(null); // null | 'new' | row
	const [form, setForm] = useState({});
	const [errors, setErrors] = useState({});
	const [removing, setRemoving] = useState(null);
	const counter = useRef(9000);

	const shown = useMemo(() => (filter && filterValue !== 'all' ? rows.filter((r) => r[filter.key] === filterValue) : rows), [rows, filter, filterValue]);

	function openNew() {
		const init = {};
		for (const f of fields) init[f.key] = f.initial ?? (f.options ? f.options[0].value : '');
		setForm(init);
		setErrors({});
		setEditing('new');
	}
	function openEdit(row) {
		const init = {};
		for (const f of fields) init[f.key] = row[f.key] ?? '';
		setForm(init);
		setErrors({});
		setEditing(row);
	}
	function save(e) {
		e.preventDefault();
		const next = {};
		for (const f of fields) {
			const v = String(form[f.key] ?? '').trim();
			if (f.required && !v) next[f.key] = t('validation.required');
			else if (f.type === 'number' && v !== '' && (Number.isNaN(Number(v)) || Number(v) < 0)) next[f.key] = t('validation.number');
		}
		setErrors(next);
		if (Object.keys(next).length) return;
		const clean = { ...form };
		for (const f of fields) if (f.type === 'number') clean[f.key] = Number(clean[f.key] || 0);
		if (editing === 'new') {
			const id = `${idPrefix}-${++counter.current}`;
			setRows((list) => [makeRow(clean, id), ...list]);
			toast.success(t('toast.added'));
		} else {
			setRows((list) => list.map((r) => (r.id === editing.id ? makeRow({ ...r, ...clean }, r.id, r) : r)));
			toast.success(t('toast.updated'));
		}
		setEditing(null);
	}
	function confirmRemove() {
		setRows((list) => list.filter((r) => r.id !== removing.id));
		setRemoving(null);
		toast.success(t('toast.deleted'));
	}

	return (
		<>
			<title>{`${title} · ${t('brand.name')}`}</title>
			<div className="flex flex-wrap items-end justify-between gap-3">
				<h1 className="text-4xl font-medium sm:text-5xl">{title}</h1>
				<Button data-testid="open-modal" className="rounded-[2px]" onClick={openNew}>
					<Plus className="size-4" aria-hidden="true" />
					{addLabel}
				</Button>
			</div>

			<section aria-label={t('manage.summary')} className="mt-6 grid grid-cols-1 border border-fg bg-surface sm:grid-cols-3">
				{summary}
			</section>

			<div className="mt-6 border border-fg bg-surface p-5">
				<DataTable
					rows={shown}
					columns={columns}
					searchKeys={searchKeys}
					pageSize={pageSize}
					cell={cell}
					toolbar={
						filter && (
							<Select aria-label={filter.label} value={filterValue} onChange={(e) => setFilterValue(e.target.value)} options={[{ value: 'all', label: filter.allLabel }, ...filter.options]} className="min-w-44" />
						)
					}
					actions={(row) => (
						<span className="inline-flex gap-1">
							<button type="button" className="spring grid size-10 place-items-center border border-line text-muted hover:border-fg hover:text-fg" aria-label={`${t('action.edit')}: ${rowName(row)}`} onClick={() => openEdit(row)}>
								<Pencil className="size-4" aria-hidden="true" />
							</button>
							<button type="button" className="spring grid size-10 place-items-center border border-line text-muted hover:border-stamp hover:text-stamp" aria-label={`${t('action.delete')}: ${rowName(row)}`} onClick={() => setRemoving(row)}>
								<Trash2 className="size-4" aria-hidden="true" />
							</button>
						</span>
					)}
				/>
			</div>

			<Modal
				open={!!editing}
				onClose={() => setEditing(null)}
				title={editing === 'new' ? addLabel : t('manage.editTitle')}
				footer={
					<>
						<Button variant="outline" className="rounded-[2px]" onClick={() => setEditing(null)}>
							{t('action.cancel')}
						</Button>
						<Button type="submit" form="manage-form" className="rounded-[2px]">
							{t('action.save')}
						</Button>
					</>
				}
			>
				<form id="manage-form" onSubmit={save} noValidate className="grid grid-cols-1 gap-4 sm:grid-cols-2">
					{fields.map((f) => {
						const common = { label: f.label, value: form[f.key] ?? '', error: errors[f.key], required: f.required, className: f.wide ? 'sm:col-span-2' : '', onChange: (e) => setForm((v) => ({ ...v, [f.key]: e.target.value })) };
						if (f.options) return <Select key={f.key} {...common} options={f.options} />;
						if (f.type === 'textarea') return <Textarea key={f.key} {...common} rows={3} />;
						return <Input key={f.key} {...common} type={f.type === 'number' ? 'number' : f.type === 'datetime' ? 'datetime-local' : 'text'} inputMode={f.type === 'number' ? 'numeric' : undefined} />;
					})}
				</form>
			</Modal>

			<Modal
				open={!!removing}
				onClose={() => setRemoving(null)}
				title={t('manage.deleteTitle')}
				size="sm"
				footer={
					<>
						<Button variant="outline" className="rounded-[2px]" onClick={() => setRemoving(null)}>
							{t('action.cancel')}
						</Button>
						<Button variant="danger" className="rounded-[2px]" onClick={confirmRemove}>
							{t('action.delete')}
						</Button>
					</>
				}
			>
				<p>{removing ? t('manage.deleteText', { name: rowName(removing) }) : ''}</p>
			</Modal>
		</>
	);
}
