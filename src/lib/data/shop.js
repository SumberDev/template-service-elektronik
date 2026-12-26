/** Data dummy bengkel elektronik (seeded, deterministik). */
import { createRng, REF_DATE } from './dummy.js';

export const DEVICE_TYPES = ['tv', 'ricecooker', 'setrika', 'speaker', 'kipas'];
const BRANDS = ['Kirana', 'Nusantara', 'Sumber Jaya', 'Gemilang', 'Mitra Rumah', 'Cakra', 'Bintang Timur', 'Lestari'];
const SPECS = {
	tv: ['LED 32 inci', 'LED 43 inci', 'LED 50 inci', 'LED 24 inci', 'LCD 29 inci'],
	ricecooker: ['1,8 liter', '1 liter', '2 liter digital'],
	setrika: ['350 watt', '400 watt uap', '300 watt'],
	speaker: ['aktif 2.1', 'bluetooth portabel', 'karaoke 12 inci'],
	kipas: ['berdiri 16 inci', 'dinding 18 inci', 'meja 12 inci']
};
const COMPLAINTS = {
	tv: ['Mati total, lampu standby nyala', 'Ada suara tapi layar gelap', 'Layar bergaris vertikal', 'Mati sendiri setelah 10 menit', 'Remote tidak merespons', 'Gambar berkedip'],
	ricecooker: ['Nasi tidak matang, lampu cook mati', 'Tidak panas sama sekali', 'Lampu warm tidak menyala', 'Sering lompat ke warm', 'Kabel power panas'],
	setrika: ['Tidak panas', 'Panas tidak bisa diatur', 'Kabel putus di pangkal', 'Uap tidak keluar', 'Percikan listrik saat dicolok'],
	speaker: ['Suara pecah di volume besar', 'Satu sisi mati', 'Dengung keras', 'Tidak bisa dihidupkan', 'Bluetooth putus-putus'],
	kipas: ['Putaran lemah, bunyi berdecit', 'Mati total', 'Hanya satu kecepatan', 'Tidak bisa menoleh', 'Berbau gosong']
};
const ACCESSORY_SETS = ['Remote, kabel power', 'Kabel power', 'Dus asli, kabel power', 'Tanpa kelengkapan', 'Remote, kabel power, dus', 'Panci dalam, kabel power', 'Kaki penyangga, kabel power'];
const DIAGNOSES = [
	'IC regulator STR rusak', 'Elco 470 uF 25V menggembung', 'Trafo flyback bocor', 'Mosfet daya jebol', 'Thermostat tidak memutus', 'Elemen pemanas putus',
	'Kapasitor run 2,5 uF lemah', 'Fuse putus, dioda bridge short', 'Kabel dan steker aus', 'Kumparan motor kendor', 'Potensiometer volume kotor', 'IC audio TDA mati',
	'Backlight LED strip mati', 'Solderan kaki konektor dingin', 'Sensor suhu bergeser'
];
const TECHS = ['Hasan', 'Joko', 'Wahyu', 'Dika'];
const FIRST = ['Budi', 'Siti', 'Agus', 'Dewi', 'Rizky', 'Putri', 'Andi', 'Wulan', 'Fajar', 'Ayu', 'Hendra', 'Ratna', 'Dimas', 'Intan', 'Yusuf', 'Nurul', 'Bayu', 'Lestari', 'Eko', 'Rina', 'Teguh', 'Maya', 'Arif', 'Sri'];
const LAST = ['Santoso', 'Rahayu', 'Wijaya', 'Kusuma', 'Pratama', 'Saputra', 'Hidayat', 'Nugroho', 'Setiawan', 'Wibowo', 'Gunawan', 'Permana', 'Hakim', 'Utami', 'Purnomo', 'Firmansyah', 'Halim'];
const STREETS = ['Jl. Ngagel Jaya Selatan', 'Jl. Darmo Permai', 'Jl. Kertajaya', 'Jl. Raya Gubeng', 'Jl. Wonokromo', 'Jl. Rungkut Madya', 'Jl. Manyar Kertoarjo', 'Jl. Dukuh Kupang', 'Jl. Mulyosari', 'Jl. Barata Jaya', 'Jl. Jemursari'];
export const ZONES = [
	{ id: 'z1', fee: 15000 },
	{ id: 'z2', fee: 25000 },
	{ id: 'z3', fee: 40000 }
];

const nameOf = (rng) => `${rng.pick(FIRST)} ${rng.pick(LAST)}`;
const phoneOf = (rng) => `08${rng.pick(['12', '13', '21', '52', '57', '77', '81', '95'])}-${rng.digits(4)}-${rng.digits(4)}`;
const day = 86400000;

export function makeIntake(count = 36, seed = 11) {
	const rng = createRng(seed);
	return Array.from({ length: count }, (_, i) => {
		const type = rng.weighted(DEVICE_TYPES, [4, 4, 2, 2, 2]);
		return {
			id: `TKT-${2400 + i + 1}`,
			customer: nameOf(rng),
			phone: phoneOf(rng),
			type,
			brand: rng.pick(BRANDS),
			spec: rng.pick(SPECS[type]),
			complaint: rng.pick(COMPLAINTS[type]),
			accessories: rng.pick(ACCESSORY_SETS),
			photos: rng.int(1, 4),
			receivedAt: new Date(REF_DATE.getTime() - rng.int(0, 20) * day).toISOString(),
			status: rng.weighted(['diterima', 'diperiksa', 'dikerjakan', 'selesai', 'diambil'], [3, 3, 4, 3, 3])
		};
	});
}

export function makeRepairs(count = 32, seed = 23) {
	const rng = createRng(seed);
	return Array.from({ length: count }, (_, i) => {
		const type = rng.weighted(DEVICE_TYPES, [4, 4, 2, 2, 2]);
		const status = rng.weighted(['didiagnosa', 'dikerjakan', 'tunggu_part', 'selesai'], [4, 5, 3, 5]);
		const approval = status === 'didiagnosa' ? rng.weighted(['waiting', 'approved'], [3, 1]) : rng.weighted(['approved', 'rejected'], [9, 1]);
		return {
			id: `SRV-${3100 + i + 1}`,
			customer: nameOf(rng),
			type,
			brand: rng.pick(BRANDS),
			spec: rng.pick(SPECS[type]),
			diagnosis: rng.pick(DIAGNOSES),
			estimate: rng.money(45000, type === 'tv' ? 650000 : 280000, 5000),
			approval,
			status,
			tech: rng.pick(TECHS),
			days: rng.int(0, 6)
		};
	});
}

const COMP_DEFS = [
	['Resistor 10 kΩ 1/4W', 'resistor', 120, 300], ['Resistor 1 kΩ 1/4W', 'resistor', 120, 300], ['Resistor 220 Ω 1/2W', 'resistor', 90, 400], ['Resistor 0,22 Ω 2W', 'resistor', 40, 1500],
	['Elco 470 uF 25V', 'kapasitor', 60, 1800], ['Elco 1000 uF 16V', 'kapasitor', 50, 2200], ['Elco 2200 uF 35V', 'kapasitor', 30, 4500], ['Kapasitor film 0,1 uF 630V', 'kapasitor', 40, 1500],
	['Kapasitor run 2,5 uF', 'kapasitor', 15, 12000], ['Kapasitor run 3 uF', 'kapasitor', 12, 13000],
	['IC regulator 7805', 'ic', 40, 3500], ['IC regulator LM317', 'ic', 25, 4500], ['IC audio TDA2030', 'ic', 18, 14000], ['IC STR-A6159', 'ic', 10, 22000], ['IC driver LED backlight', 'ic', 14, 18000],
	['Fuse kaca 2A', 'fuse', 80, 700], ['Fuse kaca 5A', 'fuse', 70, 700], ['Fuse keramik 10A', 'fuse', 30, 2500], ['Termal fuse 120°C', 'fuse', 35, 3000],
	['Mosfet K3878', 'mosfet', 16, 16000], ['Mosfet 2SK2645', 'mosfet', 12, 18000], ['Mosfet FQP50N06', 'mosfet', 20, 9000],
	['Flyback TV 14 inci', 'flyback', 6, 65000], ['Trafo SMPS EE25', 'trafo', 9, 28000], ['Trafo power 2A', 'trafo', 8, 35000],
	['Dioda bridge KBL408', 'dioda', 40, 3500], ['Dioda 1N4007', 'dioda', 200, 250], ['Dioda zener 12V', 'dioda', 60, 500],
	['Thermostat rice cooker', 'pemanas', 14, 15000], ['Elemen pemanas setrika', 'pemanas', 10, 24000], ['Elemen pemanas rice cooker 400W', 'pemanas', 8, 38000],
	['Kabel power 2 meter', 'kabel', 50, 9000], ['Steker kaki dua', 'kabel', 70, 3500], ['Kabel fleksibel 2x0,75 per meter', 'kabel', 100, 4500],
	['LED strip backlight 43 inci', 'led', 20, 32000], ['LED strip backlight 32 inci', 'led', 24, 26000],
	['Potensiometer 50 kΩ stereo', 'lainnya', 30, 4500], ['Saklar kipas 3 kecepatan', 'lainnya', 18, 11000], ['Motor kipas 16 inci', 'lainnya', 7, 85000], ['Sakelar tekan rice cooker', 'lainnya', 22, 6000]
];

export function makeComponents(seed = 31) {
	const rng = createRng(seed);
	return COMP_DEFS.map(([name, category, base, price], i) => {
		const min = Math.max(4, Math.round(base * 0.25));
		return {
			id: `K-${String(i + 1).padStart(3, '0')}`,
			name,
			category,
			stock: rng.weighted([rng.int(0, min - 1), rng.int(min, base)], [1, 5]),
			min,
			price,
			drawer: `${rng.pick(['A', 'B', 'C', 'D'])}-${String(rng.int(1, 12)).padStart(2, '0')}`
		};
	});
}

const CALL_ITEMS = ['TV LED 50 inci tidak menyala', 'TV LED 43 inci layar bergaris', 'TV 55 inci mati total', 'Speaker karaoke dengung', 'Kulkas dua pintu tidak dingin', 'Mesin cuci tidak berputar', 'TV LED 65 inci backlight mati', 'Dispenser tidak panas'];
export function makeCallouts(count = 28, seed = 41) {
	const rng = createRng(seed);
	return Array.from({ length: count }, (_, i) => {
		const zone = rng.weighted(ZONES, [4, 3, 2]);
		const d = new Date(REF_DATE.getTime() + rng.int(-6, 9) * day);
		d.setHours(rng.pick([9, 10, 11, 13, 14, 15, 16]), rng.pick([0, 30]), 0, 0);
		return {
			id: `PGL-${700 + i + 1}`,
			customer: nameOf(rng),
			address: `${rng.pick(STREETS)} No. ${rng.int(1, 120)}, Surabaya`,
			item: rng.pick(CALL_ITEMS),
			at: d.toISOString(),
			zone: zone.id,
			fee: zone.fee,
			tech: rng.pick(TECHS),
			status: d < REF_DATE ? rng.weighted(['selesai', 'batal'], [6, 1]) : rng.weighted(['dijadwalkan', 'berangkat'], [6, 1])
		};
	});
}

export function makeNotes(count = 32, seed = 53) {
	const rng = createRng(seed);
	return Array.from({ length: count }, (_, i) => {
		const type = rng.weighted(DEVICE_TYPES, [4, 4, 2, 2, 2]);
		const labor = rng.money(35000, 250000, 5000);
		const parts = rng.bool(0.8) ? rng.money(8000, 320000, 1000) : 0;
		const paidAt = new Date(REF_DATE.getTime() - rng.int(0, 70) * day);
		const status = rng.weighted(['lunas', 'belum_diambil', 'klaim'], [8, 2, 1]);
		const until = new Date(paidAt.getTime() + 30 * day);
		return {
			id: `NTA-${5200 + i + 1}`,
			customer: nameOf(rng),
			type,
			spec: rng.pick(SPECS[type]),
			labor,
			parts,
			total: labor + parts,
			paidAt: paidAt.toISOString(),
			warrantyUntil: until.toISOString(),
			status: status === 'lunas' && until > REF_DATE ? 'garansi' : status
		};
	});
}

/** Pita ringkas beranda dan seri mingguan. */
export function makeDashboardSeries(seed = 67) {
	const rng = createRng(seed);
	const hours = Array.from({ length: 10 }, (_, i) => ({ label: String(8 + i), value: [2, 5, 7, 4, 3, 5, 6, 4, 2, 1][i] + rng.int(0, 1) }));
	const wait = Array.from({ length: 14 }, (_, i) => ({ label: String(i + 1), value: Math.round((2.4 + Math.sin(i / 2) * 0.6 + rng.float(-0.3, 0.3)) * 10) / 10 }));
	const money = Array.from({ length: 14 }, (_, i) => ({ label: String(i + 1), value: rng.money(900000, 2600000, 10000) + i * 20000 }));
	const days = ['sen', 'sel', 'rab', 'kam', 'jum', 'sab', 'min'];
	const cats = ['tv', 'ricecooker', 'kecil', 'panggilan'];
	const weekly = days.map((d) => ({ label: d, parts: cats.map((c, ci) => rng.money(90000 + ci * 20000, 700000 - ci * 90000, 10000)) }));
	const heat = Array.from({ length: 7 }, (_, d) => Array.from({ length: 10 }, (_, h) => Math.max(0, Math.round([1, 3, 5, 4, 2, 4, 5, 4, 2, 1][h] * (d === 5 ? 1.4 : d === 6 ? 0.4 : 1) + rng.float(-1, 1.2)))));
	const mix = [
		{ key: 'tv', value: 34 },
		{ key: 'ricecooker', value: 28 },
		{ key: 'setrika', value: 12 },
		{ key: 'speaker', value: 13 },
		{ key: 'kipas', value: 13 }
	];
	const techs = [
		{ label: 'Hasan', value: 46 },
		{ label: 'Joko', value: 38 },
		{ label: 'Wahyu', value: 31 },
		{ label: 'Dika', value: 24 }
	];
	return { hours, wait, money, weekly, heat, mix, techs, days, cats };
}
