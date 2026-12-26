/**
 * Adegan hero: satu rice cooker (badan + tutup Lathe, gagang Tube, panel melengkung, tombol) di atas podium giok bundar.
 * Cahaya dari RoomEnvironment + satu lampu utama + satu lampu tepi. Tanpa shadow map: bayangan kontak berupa tekstur radial.
 * Hanya file di folder ini yang boleh mengimpor 'three'.
 */
import {
	WebGLRenderer,
	Scene,
	PerspectiveCamera,
	Group,
	Mesh,
	LatheGeometry,
	CylinderGeometry,
	TorusGeometry,
	SphereGeometry,
	TubeGeometry,
	CatmullRomCurve3,
	Vector2,
	Vector3,
	MeshStandardMaterial,
	MeshBasicMaterial,
	PlaneGeometry,
	CanvasTexture,
	DirectionalLight,
	PMREMGenerator,
	ACESFilmicToneMapping,
	SRGBColorSpace,
	DoubleSide,
	Color
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const v2 = (pts) => pts.map(([x, y]) => new Vector2(x, y));

/** Profil badan: kaki, perut membulat, sisi lurus, bibir atas. */
const BODY = v2([
	[0.0, 0.1], [0.7, 0.1], [0.8, 0.13], [0.92, 0.25], [0.985, 0.42], [1.0, 0.58],
	[1.0, 0.98], [0.985, 1.12], [0.96, 1.2], [0.0, 1.2]
]);
/** Profil tutup: bahu bulat lalu kubah landai. */
const LID = v2([
	[0.0, 1.2], [0.985, 1.2], [1.0, 1.26], [0.99, 1.36], [0.93, 1.5], [0.78, 1.66], [0.55, 1.8], [0.3, 1.88], [0.0, 1.9]
]);
const BASE_RING = v2([[0.0, 0.0], [0.74, 0.0], [0.8, 0.02], [0.82, 0.12], [0.0, 0.12]]);
const PODIUM = v2([[0.0, 0.0], [2.05, 0.0], [2.1, 0.03], [2.1, 0.2], [2.04, 0.24], [0.0, 0.24]]);

function shadowTexture() {
	const c = document.createElement('canvas');
	c.width = c.height = 128;
	const g = c.getContext('2d');
	const grad = g.createRadialGradient(64, 64, 6, 64, 64, 62);
	grad.addColorStop(0, 'rgba(0,0,0,0.55)');
	grad.addColorStop(0.55, 'rgba(0,0,0,0.22)');
	grad.addColorStop(1, 'rgba(0,0,0,0)');
	g.fillStyle = grad;
	g.fillRect(0, 0, 128, 128);
	return new CanvasTexture(c);
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ context: WebGL2RenderingContext, width: number, height: number, dpr: number, colors: Record<string, number>, reducedMotion: boolean }} opts
 */
export default function createScene(canvas, { context, width, height, dpr, colors, reducedMotion }) {
	const renderer = new WebGLRenderer({ canvas, context, antialias: true, alpha: true });
	renderer.setPixelRatio(dpr);
	renderer.setSize(width, height, false);
	renderer.setClearColor(0x000000, 0);
	renderer.toneMapping = ACESFilmicToneMapping;
	renderer.outputColorSpace = SRGBColorSpace;

	const scene = new Scene();
	const pmrem = new PMREMGenerator(renderer);
	const room = new RoomEnvironment();
	const envTex = pmrem.fromScene(room, 0.04, 0.1, 100, { size: 128 }).texture;
	scene.environment = envTex;
	scene.environmentIntensity = 0.5;

	const camera = new PerspectiveCamera(28, width / Math.max(1, height), 0.1, 60);
	const look = new Vector3(0, 1.0, 0);

	const root = new Group();
	scene.add(root);

	// Material
	const ceramic = new MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.16, metalness: 0.0 });
	const metal = new MeshStandardMaterial({ color: 0xc4c8c6, roughness: 0.42, metalness: 1.0 });
	const dark = new MeshStandardMaterial({ color: 0x24282a, roughness: 0.55, metalness: 0.1 });
	const panel = new MeshStandardMaterial({ color: 0x2b3033, roughness: 0.4, metalness: 0.2, side: DoubleSide });
	const accentMat = new MeshStandardMaterial({ color: colors.accent, roughness: 0.38, metalness: 0.05 });
	const primaryMat = new MeshStandardMaterial({ color: colors.primary, roughness: 0.5, metalness: 0.08 });
	const podiumMat = new MeshStandardMaterial({ color: colors.primary, roughness: 0.22, metalness: 0.25 });

	// Podium + garis vermilion tipis di tepinya
	const podium = new Mesh(new LatheGeometry(PODIUM, 64), podiumMat);
	root.add(podium);
	const pin = new Mesh(new TorusGeometry(2.06, 0.014, 6, 72), accentMat);
	pin.rotation.x = Math.PI / 2;
	pin.position.y = 0.17;
	root.add(pin);

	// Bayangan kontak
	const shadow = new Mesh(new PlaneGeometry(3.3, 3.3), new MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }));
	shadow.rotation.x = -Math.PI / 2;
	shadow.position.y = 0.245;
	root.add(shadow);

	// Rice cooker
	const cooker = new Group();
	cooker.position.y = 0.24;
	root.add(cooker);
	cooker.add(new Mesh(new LatheGeometry(BASE_RING, 40), metal));
	cooker.add(new Mesh(new LatheGeometry(BODY, 56), ceramic));
	cooker.add(new Mesh(new LatheGeometry(LID, 56), ceramic));

	// garis sambungan badan dan tutup
	const seam = new Mesh(new TorusGeometry(0.99, 0.012, 6, 64), dark);
	seam.rotation.x = Math.PI / 2;
	seam.position.y = 1.2;
	cooker.add(seam);

	// panel kontrol melengkung di depan
	const plate = new Mesh(new CylinderGeometry(1.012, 1.012, 0.36, 48, 1, true, -0.46, 0.92), panel);
	plate.position.y = 0.72;
	cooker.add(plate);
	const mkButton = (angle, mat) => {
		const pivot = new Group();
		pivot.rotation.y = angle;
		const b = new Mesh(new CylinderGeometry(0.075, 0.075, 0.05, 32), mat);
		b.rotation.x = Math.PI / 2;
		b.position.set(0, 0.72, 1.035);
		pivot.add(b);
		cooker.add(pivot);
	};
	mkButton(-0.2, accentMat);
	mkButton(0.0, primaryMat);
	mkButton(0.2, metal);

	// kait tutup
	const latch = new Mesh(new RoundedBoxGeometry(0.34, 0.2, 0.1, 4, 0.04), dark);
	latch.position.set(0, 1.2, 1.0);
	cooker.add(latch);
	const latchDot = new Mesh(new CylinderGeometry(0.035, 0.035, 0.02, 20), accentMat);
	latchDot.rotation.x = Math.PI / 2;
	latchDot.position.set(0, 1.2, 1.055);
	cooker.add(latchDot);

	// gagang samping: lengkung D yang menempel utuh ke badan lewat dua dudukan
	for (const s of [-1, 1]) {
		const arc = new Mesh(new TorusGeometry(0.24, 0.05, 14, 40, Math.PI), dark);
		arc.rotation.z = s > 0 ? -Math.PI / 2 : Math.PI / 2;
		arc.position.set(s * 0.97, 0.95, 0);
		cooker.add(arc);
		for (const dy of [-0.24, 0.24]) {
			const boss = new Mesh(new RoundedBoxGeometry(0.16, 0.13, 0.15, 3, 0.04), dark);
			boss.position.set(s * 1.0, 0.95 + dy, 0);
			cooker.add(boss);
		}
	}

	// cincin logam di bibir tutup dan di dasar badan
	const lidRing = new Mesh(new TorusGeometry(1.0, 0.028, 10, 72), metal);
	lidRing.rotation.x = Math.PI / 2;
	lidRing.position.y = 1.27;
	cooker.add(lidRing);
	const footRing = new Mesh(new TorusGeometry(0.8, 0.02, 8, 64), metal);
	footRing.rotation.x = Math.PI / 2;
	footRing.position.y = 0.13;
	cooker.add(footRing);

	// jendela tampilan dan lampu indikator di panel
	const glow = new MeshBasicMaterial({ color: 0x7fe3b4 });
	const glowRed = new MeshBasicMaterial({ color: 0xff7a5c });
	const onPanel = (angle, y, geo, mat, z = 1.03) => {
		const pivot = new Group();
		pivot.rotation.y = angle;
		const m = new Mesh(geo, mat);
		m.position.set(0, y, z);
		pivot.add(m);
		cooker.add(pivot);
		return m;
	};
	onPanel(0, 0.86, new RoundedBoxGeometry(0.34, 0.09, 0.03, 2, 0.012), new MeshStandardMaterial({ color: 0x0d1412, roughness: 0.2, metalness: 0.3 }));
	onPanel(0, 0.86, new PlaneGeometry(0.26, 0.04), glow, 1.047);
	for (const [ang, mat] of [[-0.2, glowRed], [-0.07, glow], [0.07, glow], [0.2, glow]]) {
		onPanel(ang, 0.57, new CylinderGeometry(0.016, 0.016, 0.02, 14).rotateX(Math.PI / 2), mat, 1.03);
	}

	// kabel daya dari belakang badan ke tepi podium
	const cable = new CatmullRomCurve3([
		new Vector3(0, 0.3, -0.98),
		new Vector3(0, 0.22, -1.2),
		new Vector3(0.3, 0.02, -1.45),
		new Vector3(0.9, 0.0, -1.7),
		new Vector3(1.5, 0.0, -1.35)
	]);
	const cableMesh = new Mesh(new TubeGeometry(cable, 48, 0.028, 8, false), dark);
	cableMesh.position.y = 0.012;
	cooker.add(cableMesh);
	const socket = new Mesh(new RoundedBoxGeometry(0.2, 0.14, 0.1, 2, 0.03), dark);
	socket.position.set(0, 0.3, -1.0);
	cooker.add(socket);

	// lubang uap di puncak tutup
	const vent = new Mesh(new CylinderGeometry(0.17, 0.2, 0.09, 40), dark);
	vent.position.y = 1.92;
	cooker.add(vent);
	const ventCap = new Mesh(new CylinderGeometry(0.095, 0.11, 0.06, 32), accentMat);
	ventCap.position.y = 1.99;
	cooker.add(ventCap);
	const ventDome = new Mesh(new SphereGeometry(0.095, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), accentMat);
	ventDome.position.y = 2.02;
	cooker.add(ventDome);
	const ventSlot = new Mesh(new RoundedBoxGeometry(0.2, 0.025, 0.045, 2, 0.01), dark);
	ventSlot.position.set(0, 1.955, 0.17);
	cooker.add(ventSlot);

	// Cahaya
	const key = new DirectionalLight(0xfff3e4, 3.0);
	key.position.set(3.5, 6, 4.5);
	scene.add(key);
	const rim = new DirectionalLight(0xe8fff4, 1.8);
	rim.position.set(-5, 3, -4);
	scene.add(rim);

	let aspect = width / Math.max(1, height);
	let yaw = 0;
	let pitch = 0;
	let targetYaw = 0;
	let targetPitch = 0;
	let last = 0;
	let force = true;
	let frames = 0;
	let frozen = false;
	let active = performance.now();

	const applyColors = (c) => {
		accentMat.color.setHex(c.accent);
		primaryMat.color.setHex(c.primary);
		const lum = new Color(c.page).getHSL({ h: 0, s: 0, l: 0 }).l;
		const night = lum < 0.4;
		podiumMat.color.setHex(c.primary);
		if (night) podiumMat.color.multiplyScalar(0.4);
		renderer.toneMappingExposure = night ? 0.8 : 1.0;
		ceramic.color.setHex(night ? 0xd9d6cf : 0xf4f1ea);
		key.intensity = night ? 2.2 : 3.0;
	};
	applyColors(colors);

	const place = () => {
		const dist = Math.max(6.8, 9.6 / aspect);
		const el = 0.33 + pitch;
		const az = yaw;
		camera.position.set(Math.sin(az) * Math.cos(el) * dist, Math.sin(el) * dist + 1.0, Math.cos(az) * Math.cos(el) * dist);
		camera.lookAt(look);
		camera.aspect = aspect;
		camera.updateProjectionMatrix();
	};
	place();

	return {
		render(t) {
			// Batasi ke sekitar 24 fps: gerak pelan tidak butuh lebih, CPU/GPU hemat.
			if (frozen && !force) return;
			// Setelah 7 detik tanpa interaksi, gambar ditahan (hemat CPU/GPU); gerak kembali saat pointer bergerak.
			if (!force && frames > 3 && performance.now() - active > 7000) return;
			if (!force && t - last < 0.04) return;
			force = false;
			const dt = Math.min(0.1, t - last);
			last = t;
			if (!reducedMotion) {
				const k = 1 - Math.exp(-dt * 3);
				yaw += (targetYaw + Math.sin(t * 0.25) * 0.12 - yaw) * k;
				pitch += (targetPitch - pitch) * k;
				cooker.rotation.y = t * 0.1;
			}
			place();
			// Uji ringan di 3 frame pertama (setelah kompilasi shader): bila satu frame butuh lebih dari 140 ms
			// (mis. WebGL software), animasi dihentikan dan gambar terakhir ditahan supaya halaman tetap ringan.
			const probe = frames >= 1 && frames <= 3;
			const t0 = probe ? performance.now() : 0;
			renderer.render(scene, camera);
			if (probe) {
				context.finish();
				if (performance.now() - t0 > 140) frozen = true;
			}
			frames++;
		},
		resize(w, h) {
			force = true;
			aspect = w / Math.max(1, h);
			renderer.setSize(w, h, false);
			place();
		},
		setColors(c) {
			force = true;
			applyColors(c);
		},
		pointer(x, y) {
			active = performance.now();
			targetYaw = x * 0.35;
			targetPitch = -y * 0.07;
		},
		dispose() {
			scene.traverse((o) => {
				if (o.geometry) o.geometry.dispose();
				if (o.material) o.material.dispose?.();
			});
			envTex.dispose();
			pmrem.dispose();
			renderer.dispose();
		}
	};
}
