/** Peta status -> warna Badge. Label diambil dari i18n `status.<kode>`. */
/** @type {Record<string, 'neutral'|'primary'|'accent'|'success'|'warning'|'danger'|'info'>} */
export const STATUS_TONE = {
	diterima: 'neutral',
	diperiksa: 'warning',
	dikerjakan: 'primary',
	selesai: 'success',
	diambil: 'neutral',
	didiagnosa: 'neutral',
	tunggu_part: 'warning',
	dijadwalkan: 'primary',
	berangkat: 'accent',
	batal: 'danger',
	lunas: 'success',
	garansi: 'primary',
	belum_diambil: 'warning',
	klaim: 'danger',
	approved: 'success',
	waiting: 'warning',
	rejected: 'danger'
};
