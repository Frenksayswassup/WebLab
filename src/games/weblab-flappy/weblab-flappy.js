// src/arcade/tapInput.ts
var v = /* @__PURE__ */ new Set([
	"Space",
	"ArrowUp",
	"KeyW"
]), V = {
	sq: {
		play: "Luaj",
		again: "Luaj përsëri",
		resume: "Vazhdo",
		paused: "Pauzë",
		over: "Loja mbaroi",
		record: "Rekord i ri personal!",
		recordLive: "Rekord i ri!",
		score: "Pikët",
		best: "Rekordi",
		tagline: "Fluturo mes pengesave dhe thyej rekordin tënd.",
		flap: "Fluturo",
		click: "Kliko",
		pause: "Pauzë",
		tap: "Prek ekranin",
		ready: "Gati?",
		readyTouch: "Prek për të fluturuar",
		readyKeys: "Kliko ose shtyp Space",
		games: "Lojërat",
		restart: "Nis nga fillimi",
		soundOn: "Ndiz zërin",
		soundOff: "Fik zërin",
		share: "Ndaj rezultatin",
		copied: "U kopjua",
		shareText: (e) => `Bëra ${e} pikë në WebLab Flappy. A më kalon dot?`,
		shield: "Mbrojtje!",
		wide: "Më shumë hapësirë!",
		gameLabel: "WebLab Flappy, lojë fluturimi"
	},
	en: {
		play: "Play",
		again: "Play again",
		resume: "Resume",
		paused: "Paused",
		over: "Game over",
		record: "New personal record!",
		recordLive: "New record!",
		score: "Score",
		best: "Best",
		tagline: "Fly through the gaps and beat your own record.",
		flap: "Fly up",
		click: "Click",
		pause: "Pause",
		tap: "Tap the screen",
		ready: "Ready?",
		readyTouch: "Tap to fly",
		readyKeys: "Click or press Space",
		games: "Games",
		restart: "Restart",
		soundOn: "Turn sound on",
		soundOff: "Turn sound off",
		share: "Share score",
		copied: "Copied",
		shareText: (e) => `I scored ${e} in WebLab Flappy. Can you beat me?`,
		shield: "Shield!",
		wide: "Wider gaps!",
		gameLabel: "WebLab Flappy, a flying game"
	}
}, 
// src/weblab-flappy/config.ts
H = {
	gravity: 1500,
	flap: 455,
	maxFall: 640
}, re = [
	[
		0,
		7.5,
		18.5
	],
	[
		0,
		-13,
		11.5
	],
	[
		0,
		-26,
		8.5
	]
], i = {
	speed: 195,
	gap: 222,
	up: 150,
	down: 125
}, a = {
	speed: 282,
	gap: 170,
	up: 210,
	down: 138
}, 
// src/weblab-flappy/render/mascots.ts
o = "#0b0c16", s = "#1677f2", c = .1, l = .17, u = {
	x: 519,
	y: 530
}, d = (e, t, n) => e + (t - e) * n, f = (e, t, n) => [d(e[0], t[0], n), d(e[1], t[1], n)];
function p(e, t, n, r, i, a) {
	e.beginPath(), e.moveTo(t[0], t[1]), e.quadraticCurveTo(n[0], n[1], r[0], r[1]), e.lineWidth = i, e.strokeStyle = a, e.stroke();
}
var ee = [
	[455, 440],
	[388, 470],
	[345, 548],
	[303, 622],
	[282, 684],
	[285, 712],
	[305, 735],
	[350, 752],
	[430, 758],
	[519, 760],
	[610, 758],
	[690, 751],
	[732, 734],
	[753, 708],
	[756, 682],
	[735, 617],
	[697, 540],
	[655, 470],
	[590, 440]
], te = [
	[
		353,
		11,
		.21
	],
	[
		460,
		11,
		.13
	],
	[
		648,
		12,
		.17
	],
	[
		592,
		13,
		.11
	],
	[
		690,
		8,
		.24
	],
	[
		400,
		7,
		.19
	]
];
function m(e, t, n, r, i, a = 0) {
	e.beginPath();
	for (let i = 0; i < 10; i++) {
		let a = -Math.PI / 2 + i * Math.PI / 5, o = i % 2 ? r * .48 : r;
		e.lineTo(t + Math.cos(a) * o, n + Math.sin(a) * o);
	}
	e.closePath(), a && (e.lineJoin = "round", e.lineWidth = a * 2, e.strokeStyle = o, e.stroke()), e.fillStyle = i, e.fill();
}
function h(e, t, n, r, i = 1, a = 1, s = 0) {
	let c = n === "green" ? 190 : 192, u = n === "green" ? [47, 125] : [54, 132];
	e.save(), e.scale(l / Math.sqrt(a), l * a), e.rotate(s + Math.sin(r * 5) * .05), e.lineCap = "round";
	for (let a of [!0, !1]) {
		for (let t = 0; t < 2; t++) {
			let n = u[t] - c / 2 + 3, s = Math.sin(r * 11 + t * Math.PI) * 15 * i;
			p(e, [n, 84], [n, 104], [n + s, 124], a ? 54 : 15, a ? "#fff" : o);
		}
		a ? t.rim(e, n, -c / 2, -112) : t.part(e, n, -c / 2, -112);
	}
	e.restore();
}
function g(e, t, n, r, i = .2) {
	let a = Math.sin(n * 4) * .025;
	e.save(), e.scale(1 + a, 1 - a), e.beginPath(), e.arc(0, 0, t, 0, 7);
	let o = e.globalAlpha;
	e.globalAlpha = o * i, e.fillStyle = r, e.fill(), e.globalAlpha = o, e.lineCap = "round", e.lineWidth = 3, e.strokeStyle = "#fff", e.stroke(), e.beginPath(), e.arc(0, 0, t - 8, Math.PI * 1.08, Math.PI * 1.4), e.lineWidth = 4, e.stroke(), e.restore();
}
// src/weblab-flappy/render/background.ts
var _ = (e) => [
	1,
	3,
	5
].map((t) => parseInt(e.slice(t, t + 2), 16)), e = (e, t, n, r, i, a, o, s) => ({
	top: _(e),
	bottom: _(t),
	cloud: _(n),
	far: _(r),
	near: _(i),
	pool: _(a),
	deep: _(o),
	night: s
}), y = [
	e("#2f8cf6", "#d3eaff", "#ffffff", "#a3cffb", "#7fbbf9", "#1677f2", "#0a4cb0", 0),
	e("#2450c8", "#a9c4ff", "#dfe8ff", "#7f9fee", "#5f85e6", "#1a5fe0", "#0c3694", .25),
	e("#061130", "#1d4c9f", "#2f559c", "#173a7c", "#122f69", "#0f4fb8", "#071f56", 1),
	e("#6bb9ff", "#f6faff", "#ffffff", "#c3e0fd", "#a2cffb", "#2b8bf7", "#0d5fd0", 0)
], b = [
	"top",
	"bottom",
	"cloud",
	"far",
	"near",
	"pool",
	"deep"
], x = (e, t = 1) => `rgba(${e[0] | 0},${e[1] | 0},${e[2] | 0},${t})`, S = (e) => {
	let t = Math.sin(e * 127.1 + 11.7) * 43758.5453;
	return t - Math.floor(t);
}, C = [
	"<weblab/>",
	"git push",
	"score++",
	"{ }",
	"while (up) fly()",
	"H2O",
	"01101",
	"flap();",
	"const lab",
	"</body>"
], 
// src/weblab-flappy/render/heroAnimator.ts
w = (e, t, n, r) => e + (t - e) * (1 - Math.exp(-n * r)), 
// src/weblab-flappy/obstacles.ts
T = [
	"tube",
	"pipe",
	"server",
	"code",
	"drum"
], E = (e) => e.y - (e.gap + 58 * e.open) / 2, D = (e) => e.y + (e.gap + 58 * e.open) / 2, O = {
	tube: {
		inset: 9,
		cap: 17,
		round: !0
	},
	pipe: {
		inset: 12,
		cap: 24
	},
	server: {
		inset: 0,
		cap: 0
	},
	code: {
		inset: 0,
		cap: 0
	},
	drum: {
		inset: 5,
		cap: 13
	}
}, k = (e, t, n, r, i, a, o) => {
	let s = e - Math.max(r, Math.min(a, e)), c = t - Math.max(i, Math.min(o, t));
	return s * s + c * c < n * n;
}, A = (e, t) => !t.ghost && e.some(([e, n, r]) => function(e, t, n, r) {
	let { inset: i, cap: a, round: o } = O[e.kind], s = e.x, c = e.x + 92;
	if (t + r < s || t - r > c) return !1;
	let l = E(e), u = D(e);
	if (k(t, n, r, s + i, u, c - i, 740) || a && k(t, n, r, s, u, c, u + a)) return !0;
	if (o) {
		let e = 46 - i;
		return k(t, n, r, s + i, -4e3, c - i, l - e) || Math.hypot(t - s - 46, n - (l - e)) < r + e;
	}
	return k(t, n, r, s + i, -4e3, c - i, l) || a > 0 && k(t, n, r, s, l - a, c, l);
}(t, e, n, r)), 
// src/weblab-flappy/render/obstacleArt.ts
j = "#6dc4fc", M = "#7ad489", N = "#eaf5ff", P = "#12306e", F = 92, I = 4, L = 680;
function R(e, t, n, r, i, a, s) {
	e.beginPath(), e.roundRect(t + I / 2, n + I / 2, r - I, i - I, a), e.fillStyle = s, e.fill(), e.lineWidth = I, e.strokeStyle = o, e.stroke();
}
var z = (e, t, n, r, i, a) => {
	e.fillStyle = a, e.fillRect(t, n, r, i);
}, B = (e, t, n, r, i) => {
	e.fillStyle = i, e.beginPath(), e.arc(t, n, r, 0, 7), e.fill();
}, ne = [
	s,
	M,
	j
], t = (e, t, n, r, i) => {
	let { inset: a, cap: s } = O.tube, c = a, l = F - a * 2, u = l / 2, d = ne[i % 3];
	if (n) {
		e.beginPath(), e.roundRect(c + 2, 2, l - 4, t + u, [
			u - 2,
			u - 2,
			0,
			0
		]), e.fillStyle = N, e.fill(), e.save(), e.clip();
		let n = 118 + i % 5 * 14;
		e.beginPath(), e.moveTo(0, -4);
		for (let t = 0; t <= F; t += 23) e.lineTo(t, n + Math.sin(t * .09 + r * 3) * 3);
		e.lineTo(F, -4), e.fillStyle = d, e.fill(), e.restore();
		for (let t = 0; t < 3; t++) B(e, 34 + t * 13, 14 + (r * (15 + t * 6) + t * 40) % (n - 24), 3 + t % 2 * 1.6, "rgba(255,255,255,.6)");
		e.beginPath(), e.roundRect(c + 2, 2, l - 4, t + u, [
			u - 2,
			u - 2,
			0,
			0
		]), e.lineWidth = I, e.strokeStyle = o, e.stroke();
	} else {
		R(e, c, 4, l, t, 0, N);
		let n = 46 + i % 4 * 12;
		e.beginPath(), e.moveTo(c + 4, t);
		for (let t = 0; t <= 6; t++) e.lineTo(c + 4 + (l - 8) * t / 6, n + Math.sin(t * 1.5 + r * 3) * 3);
		e.lineTo(c + l - 4, t), e.fillStyle = d, e.fill();
		for (let i = 0; i < 4; i++) {
			let a = Math.max(20, t - n - 10);
			B(e, 30 + i * 17 % 38, t - (r * (24 + i * 7) + i * 53) % a, 3 + i % 3 * 1.4, "rgba(255,255,255,.6)");
		}
		for (let r = n + 26; r < t - 20; r += 26) z(e, F - a - 22, r, r / 26 & 1 ? 12 : 18, 3, "rgba(11,12,22,.55)");
		R(e, 0, 0, F, s, 7, "#fff");
	}
	e.lineCap = "round", e.lineWidth = 6, e.strokeStyle = "rgba(255,255,255,.8)", e.beginPath(), e.moveTo(c + 13, n ? 46 : s + 14), e.lineTo(c + 13, Math.max(60, t - 60)), e.stroke();
}, n = (e, t, n, r, i) => {
	let { inset: a, cap: s } = O.pipe, c = F - a * 2;
	R(e, a, 4, c, t, 0, "#4a9bf7"), z(e, a + 8, s, 10, t - s, "#a9d6ff"), z(e, F - a - 15, s, 11, t - s, "#1d63c9");
	for (let n = 128 + i % 3 * 18; n < t - 26; n += 150) R(e, a - 6, n, c + 12, 18, 4, "#cfe3fd"), B(e, a + 6, n + 9, 2.6, o), B(e, F - a - 6, n + 9, 2.6, o);
	if (t > 120) {
		B(e, F / 2, 76, 22, o), B(e, F / 2, 76, 18, "#fff"), e.lineWidth = 3, e.strokeStyle = "#d93549", e.beginPath();
		let t = (n ? 1 : -1) * (.9 + Math.sin(r * 5 + i) * .35);
		e.moveTo(F / 2, 76), e.lineTo(F / 2 + Math.sin(t) * 13, 76 + Math.cos(t) * (n ? 13 : -13)), e.stroke(), B(e, F / 2, 76, 3.4, o);
	}
	R(e, 0, 0, F, s, 6, "#fff"), z(e, 6, s - 9, F - 12, 4, "#cfe3fd");
	for (let t = 0; t < 4; t++) B(e, 14 + t * 21.3, 10, 3, o);
}, r = (e, t, n, r, i) => {
	R(e, 0, 0, F, t, 8, "#dcebff"), z(e, 6, 8, 5, t - 8, "#fff");
	for (let n = 0, a = 11; a < t - 20; n++, a += 47) {
		R(e, 9, a, F - 18, 40, 5, n % 3 == i % 3 ? s : P);
		let t = Math.sin(r * (3 + (n * 7 + i) % 5) + n * 2 + i) > -.2;
		B(e, 22, a + 14, 3.6, t ? M : "#2b4a86"), B(e, 22, a + 26, 3.6, t ? "#2b4a86" : j);
		for (let t = 0; t < 3; t++) z(e, 34, a + 10 + t * 8, t === 1 ? 32 : 42, 3.6, "rgba(255,255,255,.45)");
	}
}, U = [
	[
		0,
		26,
		j
	],
	[
		1,
		34,
		M
	],
	[
		2,
		22,
		"#fff"
	],
	[
		2,
		30,
		j
	],
	[
		1,
		18,
		"#ff9eb0"
	],
	[
		1,
		38,
		"#fff"
	],
	[
		2,
		26,
		M
	],
	[
		0,
		14,
		j
	]
], W = {
	tube: t,
	pipe: n,
	server: r,
	code: (e, t, n, r, i) => {
		R(e, 0, 0, F, t, 9, "#0f1f45"), e.beginPath(), e.roundRect(4, 4, F - 8, 21, [
			6,
			6,
			0,
			0
		]), e.fillStyle = "#fff", e.fill(), z(e, 2, 25, F - 4, I, o), B(e, 16, 14.5, 4, "#ff9eb0"), B(e, 28, 14.5, 4, "#ffd34d"), B(e, 40, 14.5, 4, M), t > 96 && (e.save(), e.translate(F / 2, 57), n && e.scale(1, -1), e.fillStyle = "#fff", e.font = "800 27px ui-monospace,Menlo,Consolas,monospace", e.textAlign = "center", e.textBaseline = "middle", e.fillText([
			"{ }",
			"</>",
			"404",
			"if()"
		][i % 4], 0, 0), e.restore());
		for (let n = 0, a = 88; a < t - 12; n++, a += 17) {
			let [t, o, s] = U[(n + i) % U.length];
			e.globalAlpha = .85, z(e, 14 + t * 10, a, o, 6, s), n === 1 && Math.sin(r * 6) > 0 && z(e, 18 + t * 10 + o, a - 4, 4, 14, "#fff"), e.globalAlpha = 1;
		}
	},
	drum: (e, t, n, r, i) => {
		let { inset: a, cap: s } = O.drum, c = F - a * 2;
		for (let r = 0, l = s - I; l < t; r++, l += 104) {
			let t = ne[(r + i) % 3];
			R(e, a, l, c, 108, 0, t), z(e, a + 8, l + 6, 8, 96, "rgba(255,255,255,.4)"), z(e, a + 2, l + 24, c - 4, 4, o), z(e, a + 2, l + 82, c - 4, 4, o), R(e, a + 15, l + 36, c - 30, 38, 4, "#fff"), e.save(), e.translate(F / 2, l + 55.5), n && e.scale(1, -1), e.fillStyle = o, e.font = "800 18px \"Inter Tight Variable\",\"Inter Tight\",system-ui,sans-serif", e.textAlign = "center", e.textBaseline = "middle", e.fillText([
				"H₂O",
				"JS",
				"CSS",
				"O₂",
				"PHP"
			][(r + i) % 5], 0, 0), e.restore();
		}
		R(e, 0, 0, F, s, 5, "#fff");
	}
};
function ie(e, t, n, r, i) {
	let a = (t.index * 7 + 3) % 60;
	e.save(), t.ghost && (e.globalAlpha = .35), e.translate(t.x, 0);
	let o = E(t) - r * (E(t) - n + 20), s = D(t) + r * (L - D(t) + 20);
	e.save(), e.translate(0, o), e.scale(1, -1), W[t.kind](e, o - n + 30, !0, i, a), e.restore(), e.translate(0, s), s < L && W[t.kind](e, L - s, !1, i, a + 1), e.restore();
}
// src/weblab-flappy/render/particles.ts
var ae = 130, 
// src/weblab-flappy/render/renderer.ts
oe = 64, se = [
	"#1677f2",
	"#6dc4fc",
	"#ffffff",
	"#7ad489",
	"#ff9eb0",
	"#ffd34d"
], G = {
	green: "#7ad489",
	blue: "#6dc4fc"
}, ce = 15, le = (e) => e * e * (3 - 2 * e), K = {
	body: {
		x: 2,
		y: 2,
		w: 544,
		h: 626,
		ox: 246,
		oy: 164
	},
	green: {
		x: 550,
		y: 2,
		w: 190,
		h: 218,
		ox: 33,
		oy: 380
	},
	blue: {
		x: 744,
		y: 2,
		w: 192,
		h: 218,
		ox: 600,
		oy: 378
	},
	hand: {
		x: 2,
		y: 632,
		w: 108,
		h: 108,
		ox: 735,
		oy: 230
	},
	mouth: {
		x: 114,
		y: 632,
		w: 104,
		h: 90,
		ox: 468,
		oy: 530
	},
	footL: {
		x: 222,
		y: 632,
		w: 144,
		h: 86,
		ox: 338,
		oy: 776
	},
	footR: {
		x: 370,
		y: 632,
		w: 148,
		h: 86,
		ox: 552,
		oy: 776
	},
	code: {
		x: 522,
		y: 632,
		w: 130,
		h: 76,
		ox: 452,
		oy: 656
	},
	angryL: {
		x: 656,
		y: 632,
		w: 68,
		h: 64,
		ox: 328,
		oy: 346
	},
	angryR: {
		x: 728,
		y: 632,
		w: 70,
		h: 64,
		ox: 430,
		oy: 346
	},
	eyeL: {
		x: 802,
		y: 632,
		w: 82,
		h: 58,
		ox: 404,
		oy: 488
	},
	eyeR: {
		x: 2,
		y: 744,
		w: 80,
		h: 54,
		ox: 554,
		oy: 488
	},
	cheekL: {
		x: 86,
		y: 744,
		w: 54,
		h: 38,
		ox: 364,
		oy: 536
	},
	cheekR: {
		x: 144,
		y: 744,
		w: 54,
		h: 38,
		ox: 618,
		oy: 536
	},
	flat: {
		x: 202,
		y: 744,
		w: 48,
		h: 18,
		ox: 389,
		oy: 402
	}
}, 
// src/weblab-flappy/assets/mascots.webp?inline
q = "data:image/webp;base64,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", 
// src/weblab-flappy/render/sprites.ts
ue = 26, de = (e, t) => Object.assign(document.createElement("canvas"), {
	width: Math.ceil(e),
	height: Math.ceil(t)
}), et = [
	"body",
	"hand",
	"footL",
	"footR",
	"green",
	"blue"
];
async function tt() {
	let e = new Image();
	e.src = q, await e.decode();
	let t = [], n = e;
	for (let r = 1; r >= .25; r /= 2) {
		let i = de(e.width * r, e.height * r), a = i.getContext("2d");
		a.imageSmoothingQuality = "high", a.drawImage(n, 0, 0, i.width, i.height), t.push({
			c: i,
			k: r
		}), n = i;
	}
	let r = /* @__PURE__ */ new Map();
	for (let e of et) {
		let n = K[e], i = de((n.w + 56) * .5, (n.h + 56) * .5), a = i.getContext("2d");
		a.scale(.5, .5);
		for (let e = 0; e < 28; e++) {
			let r = e / 28 * Math.PI * 2;
			a.drawImage(t[1].c, n.x / 2, n.y / 2, n.w / 2, n.h / 2, 28 + Math.cos(r) * ue, 28 + Math.sin(r) * ue, n.w, n.h);
		}
		a.globalCompositeOperation = "source-in", a.fillStyle = "#fff", a.fillRect(0, 0, i.width / .5, i.height / .5), r.set(e, i);
	}
	let i = t[0];
	return {
		setScale(e) {
			i = t[e > .5 ? 0 : e > .25 ? 1 : 2];
		},
		part(e, t, n = K[t].ox, r = K[t].oy, a = 1) {
			let o = K[t], s = i.k;
			e.drawImage(i.c, o.x * s, o.y * s, o.w * s, o.h * s, n, r, o.w * a, o.h * a);
		},
		rim(e, t, n = K[t].ox, i = K[t].oy) {
			let a = K[t];
			e.drawImage(r.get(t), n - 28, i - 28, a.w + 56, a.h + 56);
		}
	};
}
// src/weblab-flappy/style.css?inline
var nt = ":host{contain:layout paint style;width:100%;height:100%;display:block;position:relative}*{box-sizing:border-box;margin:0}[hidden]{display:none!important}.game{--ink:#0b1533;--line:#0b0c16;--accent:#1677f2;--sky:#6dc4fc;background:var(--accent);color:var(--ink);-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;outline:none;font:500 16px/1.4 Inter Tight Variable,Inter Tight,Segoe UI,system-ui,sans-serif;position:absolute;inset:0;overflow:hidden;container:game/size}canvas{opacity:0;width:100%;height:100%;transition:opacity .35s;display:block;position:absolute;inset:0}.loaded canvas{opacity:1}.playing canvas{touch-action:none}button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;background:0 0;border:0}:focus-visible{outline-offset:2px;box-shadow:0 0 0 7px var(--line);outline:3px solid #fff}.btn{border:3px solid var(--line);min-height:48px;box-shadow:0 5px 0 var(--line);background:#fff;padding:10px 22px;font-weight:700;line-height:1.1;transition:transform .12s,box-shadow .12s,background-color .15s,color .15s}.btn:hover{box-shadow:0 7px 0 var(--line);background:#e4f0ff;transform:translateY(-2px)}.btn:active{box-shadow:0 0 0 var(--line);transform:translateY(5px)}.main{color:var(--line);background:#ffd34d;justify-content:center;align-items:center;gap:12px;min-height:60px;padding:12px 34px;font-size:22px;font-weight:800;display:inline-flex}.main:hover{background:#ffe07e}.main svg{width:20px;height:20px;transition:transform .2s}.main:hover svg{transform:translate(4px)}.icon{width:46px;height:46px;min-height:0;box-shadow:0 3px 0 var(--line);flex:none;place-items:center;padding:0;display:grid}.icon:hover{box-shadow:0 5px 0 var(--line)}.icon:active{box-shadow:none;transform:translateY(3px)}.icon svg{width:22px;height:22px}.bar{pointer-events:none;z-index:3;align-items:flex-start;gap:10px;padding:14px;display:flex;position:absolute;inset:0 0 auto}.bar>button,.bar>.lang{pointer-events:auto}.lang{border:3px solid var(--line);box-shadow:0 3px 0 var(--line);background:#fff;display:flex}.lang button{min-width:42px;height:40px;font-size:14px;font-weight:700}.lang button:hover{background:#e4f0ff}.lang [aria-pressed=true]{background:var(--ink);color:#fff}.bar [data-id=pause]{margin-left:auto}.score{text-align:center;color:#fff;font-variant-numeric:tabular-nums;pointer-events:none;z-index:2;font-weight:800;position:absolute;inset:14px 0 auto}.outlined{paint-order:stroke fill;-webkit-text-stroke:6px var(--line);stroke-linejoin:round}.points{letter-spacing:-.02em;-webkit-text-stroke-width:11px;font-size:68px;line-height:.95}.points.pop{animation:.45s pop}.points.gold{color:#ffd34d}.hi{-webkit-text-stroke-width:4px;margin-top:6px;font-size:16px}.toast{color:#fff;text-align:center;pointer-events:none;white-space:nowrap;opacity:0;z-index:2;-webkit-text-stroke-width:9px;font-size:clamp(34px,9cqmin,64px);font-weight:800;line-height:1.05;position:absolute;top:22%;left:50%;translate:-50%}.toast.show{animation:1.6s both toast}.count{color:#fff;pointer-events:none;-webkit-text-stroke-width:14px;z-index:2;place-items:center;font-size:120px;font-weight:800;display:grid;position:absolute;inset:0}.count span{animation:.5s pop}.ready{text-align:center;color:#fff;pointer-events:none;z-index:2;opacity:0;transition:opacity .2s,transform .2s;position:absolute;top:62%;left:0;right:0;transform:translateY(14px)}.ready.on{opacity:1;transition-duration:.35s;transition-delay:.3s;transform:none}.ready b{-webkit-text-stroke-width:9px;font-size:46px;font-weight:800;line-height:1.1;display:block}.ready span{color:var(--ink);border:3px solid var(--line);box-shadow:0 3px 0 var(--line);background:#fff;margin-top:10px;padding:7px 16px;font-weight:700;animation:1.1s infinite nudge;display:inline-block}.screen{z-index:2;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .28s,visibility 0s .28s;display:flex;position:absolute;inset:0}.screen.on{opacity:1;visibility:visible;transition:opacity .28s}.screen.on>*{pointer-events:auto}.start{align-items:center;padding:70px 6cqw 19cqh}.start>div{width:46cqw;max-width:560px;transition:transform .35s cubic-bezier(.2,.8,.2,1);transform:translate(-60px)}.start.on>div{transform:none}h1{letter-spacing:-.035em;color:#fff;-webkit-text-stroke-width:clamp(9px, 1.7cqw, 18px);filter:drop-shadow(0 6px 0 var(--line));font-size:clamp(46px,11.5cqw,128px);font-weight:800;line-height:.88}h1 span{display:block}h1 em{color:var(--sky);font-style:normal}.tag{color:#fff;text-shadow:0 1px 6px #050d248c;max-width:22em;margin:22px 0 20px;font-size:clamp(16px,2.1cqw,20px);font-weight:600}.go{flex-wrap:wrap;align-items:center;gap:20px;display:flex}.bestline{color:#fff;font-variant-numeric:tabular-nums;-webkit-text-stroke-width:5px;font-size:20px;font-weight:800}.keys{color:#fff;text-shadow:0 1px 6px #050d2499;flex-wrap:wrap;gap:8px 18px;margin-top:24px;padding:0;font-size:15px;font-weight:600;list-style:none;display:flex}.keys li{align-items:center;gap:6px;display:flex}kbd{font:inherit;text-align:center;min-width:28px;color:var(--ink);text-shadow:none;border:2px solid var(--line);box-shadow:0 2px 0 var(--line);background:#fff;padding:3px 7px;font-size:13px;font-weight:700}.game:not(.touch) .forTouch,.touch .forKeys{display:none}.shade{background:#050d2480;justify-content:center;align-items:center}.card{border:4px solid var(--line);box-shadow:0 9px 0 var(--line);text-align:center;background:#fff;width:min(390px,100cqw - 32px);max-height:calc(100cqh - 24px);padding:26px 30px 30px;transition:transform .38s cubic-bezier(.2,1.35,.4,1);overflow:auto;transform:translateY(40px)scale(.94)}.on>.card{transform:none}.card h2{letter-spacing:-.025em;font-size:34px;font-weight:800;line-height:1.05}.actions{gap:14px;margin-top:22px;display:grid}.pair{gap:12px;display:flex}.pair>*{flex:1}.final{letter-spacing:-.03em;font-variant-numeric:tabular-nums;color:var(--accent);margin-top:10px;font-size:76px;font-weight:800;line-height:1}.isRecord .final{animation:1s 2 glow}.sub{color:#5a6480;font-weight:600}.sub b{color:var(--ink);font-variant-numeric:tabular-nums}.badge{border:3px solid var(--line);background:#ffd34d;margin-top:12px;padding:6px 14px;font-weight:800;animation:.6s pop;display:inline-block}.over{background:linear-gradient(#050d241f,#050d2480)}.sr{clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}@keyframes pop{0%{transform:scale(.6)}45%{transform:scale(1.28)}to{transform:scale(1)}}@keyframes nudge{50%{transform:translateY(-5px)}}@keyframes glow{50%{transform:scale(1.12)}}@keyframes toast{0%{opacity:0;transform:scale(.5)}14%{opacity:1;transform:scale(1.12)}24%,74%{opacity:1;transform:scale(1)}to{opacity:0;transform:translateY(-24px)}}@container game (aspect-ratio<1.05){.start{padding:0}.start>div{text-align:center;width:auto;max-width:none;position:absolute;inset:0;transform:none}h1{font-size:clamp(44px,min(19cqw,12cqh),120px);position:absolute;inset:74px 0 auto}.tag{display:none}.go{flex-direction:column;gap:clamp(10px,2.4cqh,18px);position:absolute;inset:72cqh 16px auto}.go .main{min-width:min(280px,80cqw)}.keys{justify-content:center;margin:0;position:absolute;inset:auto 12px max(14px,4cqh)}.toast{top:24%}}@container game (aspect-ratio<1.05) and (height<520px){h1{font-size:min(15cqw,11cqh);top:62px}h1 span{display:inline}.go{flex-direction:row;justify-content:center;top:71cqh}.go .main{min-width:0}}@container game (aspect-ratio>=1.05) and (height<460px){.bar{padding:10px}.start{padding:60px 4cqw 21cqh}h1{white-space:nowrap;font-size:min(8.4cqw,22cqh)}h1 span{display:inline}.tag{margin:12px 0;font-size:15px;line-height:1.25}.keys{gap:6px 12px;margin-top:14px;font-size:14px}.main{min-height:50px;padding:8px 26px;font-size:19px}.points{-webkit-text-stroke-width:8px;font-size:46px}.hi{margin-top:2px;font-size:14px}.ready{top:58%}.ready b{font-size:32px}.card{width:min(520px,100cqw - 24px);padding:14px 22px 20px}.card h2{font-size:26px}.final{margin-top:2px;font-size:50px}.badge{margin-top:4px;padding:3px 12px}.actions{gap:12px;margin-top:12px}}@container game (aspect-ratio>=1.05) and (height<380px){.tag{display:none}.go{margin-top:16px}.keys{margin-top:12px}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition-duration:.01ms!important}.points.pop,.isRecord .final,.ready span{animation:none}}", 
// src/weblab-flappy/ui.ts
J = (e, t = !1) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="${t ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`, Y = {
	play: J("<path d=\"M7 4l13 8-13 8z\"/>", !0),
	pause: J("<path d=\"M8 5v14M16 5v14\" stroke-width=\"5\"/>"),
	back: J("<path d=\"M19 12H5M11 5l-7 7 7 7\"/>"),
	sound: J("<path d=\"M4 9.5v5h4l5 4.5V5L8 9.5z\"/><path d=\"M16.5 9a4.5 4.5 0 010 6M19 6.5a8 8 0 010 11\"/>"),
	mute: J("<path d=\"M4 9.5v5h4l5 4.5V5L8 9.5z\"/><path d=\"M17 9.5l5 5M22 9.5l-5 5\"/>")
}, rt = `
<div class="game" tabindex="-1" role="application">
  <canvas aria-hidden="true"></canvas>
  <div class="bar">
    <button class="btn icon" data-id="exit" data-label="games">${Y.back}</button>
    <button class="btn icon" data-id="sound"></button>
    <div class="lang" data-id="lang"><button data-lang="sq" lang="sq">SQ</button><button data-lang="en" lang="en">EN</button></div>
    <button class="btn icon" data-id="pause" data-label="pause" hidden>${Y.pause}</button>
  </div>
  <div class="score" data-id="hud" hidden>
    <div class="points outlined" data-id="points">0</div>
    <div class="hi outlined" data-id="hiLine"><span data-text="best"></span> <span data-id="hi">0</span></div>
  </div>
  <div class="toast outlined" data-id="toast"></div>
  <div class="ready" data-id="ready"><b class="outlined" data-text="ready"></b><span class="forTouch" data-text="readyTouch"></span><span class="forKeys" data-text="readyKeys"></span></div>
  <div class="count outlined" data-id="count" hidden></div>

  <section class="screen start" data-id="start"><div>
    <h1 class="outlined" aria-label="WebLab Flappy"><span>Web<em>Lab</em></span> <span>Flappy</span></h1>
    <p class="tag" data-text="tagline"></p>
    <div class="go">
      <button class="btn main" data-id="play"><span data-text="play"></span>${Y.play}</button>
      <p class="bestline outlined" data-id="startBest" hidden><span data-text="best"></span> <span data-id="startBestValue"></span></p>
    </div>
    <ul class="keys">
      <li class="forKeys"><kbd>Space</kbd><kbd>↑</kbd><kbd data-text="click"></kbd> <span data-text="flap"></span></li>
      <li class="forKeys"><kbd>P</kbd> <span data-text="pause"></span></li>
      <li class="forTouch"><kbd data-text="tap"></kbd> <span data-text="flap"></span></li>
    </ul>
  </div></section>

  <section class="screen shade" data-id="paused"><div class="card" role="dialog" data-label="paused">
    <h2 data-text="paused"></h2>
    <div class="actions">
      <button class="btn main" data-id="resume"><span data-text="resume"></span>${Y.play}</button>
      <div class="pair"><button class="btn" data-id="restart" data-text="restart"></button><button class="btn" data-id="exit2" data-text="games"></button></div>
    </div>
  </div></section>

  <section class="screen shade over" data-id="over"><div class="card" role="dialog" data-label="over">
    <h2 data-text="over"></h2>
    <p class="badge" data-id="badge" data-text="record" hidden></p>
    <p class="final" data-id="final">0</p>
    <p class="sub"><span data-text="best"></span> <b data-id="finalBest">0</b></p>
    <div class="actions">
      <button class="btn main" data-id="again"><span data-text="again"></span>${Y.play}</button>
      <div class="pair"><button class="btn" data-id="share" data-text="share"></button><button class="btn" data-id="exit3" data-text="games"></button></div>
    </div>
  </div></section>
  <p class="sr" role="status" data-id="live"></p>
</div>`, 
// src/weblab-flappy/world.ts
X = 292, it = 620, Z = 23, Q = (e, t, n, r) => t + (e - t) * Math.exp(-n * r), $ = (e, t, n) => e + (t - e) * n, at = (e) => 1 - Math.exp(-e / 26);
function ot(e, t = Math.random) {
	let n = 0, r = 0, o = 0, s = null, c = 0, l = 0, u = (e) => Math.max(98, Math.min(330, e * .29)), d = {
		width: e,
		time: 0,
		hero: {
			x: u(e),
			y: X,
			vy: 0,
			angle: 0
		},
		pairs: [],
		buddy: null,
		speed: i.speed,
		score: 0,
		waiting: !0,
		shield: !1,
		dead: !1,
		landed: !1,
		freeze: 0,
		events: [],
		get wideLeft() {
			return Math.max(0, c - d.score);
		},
		reset(e) {
			Object.assign(d, {
				time: 0,
				speed: i.speed,
				score: 0,
				waiting: !0,
				shield: !1,
				dead: !1,
				landed: !1,
				freeze: 0,
				buddy: null
			}), Object.assign(d.hero, {
				x: u(d.width),
				y: X,
				vy: 0,
				angle: 0
			}), d.pairs.length = d.events.length = 0, n = d.hero.x + 540, r = c = 0, s = null, o = 6 + Math.floor(t() * 4), l = e;
		},
		resize(e) {
			let t = u(e) - d.hero.x;
			d.width = e, d.hero.x += t, n += t;
			for (let e of d.pairs) e.x += t;
			d.buddy && (d.buddy.x += t);
		},
		flap() {
			d.dead || (d.waiting && (d.time = 0), d.waiting = !1, d.hero.vy = -H.flap, d.events.push({ type: "flap" }));
		},
		step(e) {
			if (d.freeze > 0) {
				d.freeze -= e;
				return;
			}
			d.time += e;
			let t = d.hero;
			if (d.waiting) {
				t.y = X + Math.sin(d.time * 3.4) * 9, t.angle = Math.sin(d.time * 3.4 + 1) * .05;
				return;
			}
			if (function(e) {
				if (d.landed) return;
				let t = d.hero, n = Math.min(H.maxFall, t.vy + H.gravity * e);
				if (t.y += (t.vy + n) / 2 * e, t.vy = n, t.y < 34 && !d.dead && (t.y = 34, t.vy = Math.max(0, t.vy)), d.dead) {
					t.x -= 34 * e, t.angle += 5.2 * e, t.y > it && (d.landed = !0, d.hero.y = it, d.hero.vy = 0, d.events.push({
						type: "splash",
						x: d.hero.x
					}));
					return;
				}
				let r = t.vy < 60 ? -.36 : Math.min(1.05, -.36 + (t.vy - 60) / 520 * 1.41);
				t.angle = Q(t.angle, r, t.vy < 60 ? 22 : 7, e);
			}(e), d.dead) return;
			let r = at(d.score);
			d.speed = Q(d.speed, $(i.speed, a.speed, r), 1.5, e);
			let o = d.speed * e;
			for (let n of d.pairs) n.x -= o, n.glide && (n.y = n.baseY + Math.sin(n.phase + d.time * 1.5) * n.glide), n.open = Q(n.open, +(n.index < c), 6, e), !n.passed && n.x + 92 < t.x - Z && f(n);
			for (n -= o; n < d.width + 60;) p();
			d.pairs.length && d.pairs[0].x < -152 && d.pairs.shift(), function(e, t) {
				let n = d.buddy;
				n && (n.x -= e, n.phase += t, Math.hypot(n.x - d.hero.x, n.y - d.hero.y) < 58 ? (d.buddy = null, n.kind === "green" ? d.shield = !0 : c = d.score + 4, d.events.push({
					type: "buddy",
					kind: n.kind,
					x: n.x,
					y: n.y
				})) : n.x < -60 && (d.buddy = null));
			}(o, e), function() {
				let e = d.hero, t = function(e, t, n) {
					let r = Math.cos(n), i = Math.sin(n);
					return re.map(([n, a, o]) => [
						e + n * r - a * i,
						t + n * i + a * r,
						o
					]);
				}(e.x, e.y, e.angle), n = t.some(([, e, t]) => e + t > 643), r = d.pairs.find((e) => A(t, e));
				if (!n && !r) return;
				let i = r ? Math.max(e.x, Math.min(e.x + 20, r.x)) : e.x, a = e.y;
				d.shield ? (d.shield = !1, d.freeze = .07, r && (r.ghost = !0), n && (e.vy = -H.flap * 1.35), d.events.push({
					type: "shieldUsed",
					x: i,
					y: a
				})) : (d.dead = !0, d.freeze = .09, d.events.push({
					type: "hit",
					x: i,
					y: a
				}), e.vy = -330, n && (e.vy = -260));
			}();
		}
	};
	function f(e) {
		e.passed = !0, d.score++, d.events.push({
			type: "score",
			score: d.score
		}), c && d.score === c && d.events.push({ type: "wideEnd" }), l > 0 && d.score === l + 1 && d.events.push({ type: "record" });
	}
	function p() {
		let e = at(r), l = $(i.gap, a.gap, e), u = r >= 14 && t() < .28 ? 24 : 0, f = l / 2 + 62 + u, p = d.pairs.at(-1), ee = p?.baseY ?? X, te = u + (p?.glide ?? 0), m = r === 0 ? 60 : $(i.up, a.up, e) - te, h = r === 0 ? 60 : $(i.down, a.down, e) - te, g = Math.max(f, ee - m), _ = Math.max(g, Math.min(640 - f, ee + h)), v = g + t() * (_ - g), y = T.filter((e) => e !== s), b = r === 0 ? "tube" : y[Math.floor(t() * y.length)];
		s = b;
		let x = {
			index: r,
			kind: b,
			x: n,
			y: v,
			baseY: v,
			gap: l,
			glide: u,
			phase: t() * 6.28,
			open: +(r < c),
			passed: !1,
			ghost: !1
		};
		p && r >= o && !d.buddy && (d.buddy = {
			kind: t() < .5 && !d.shield ? "green" : "blue",
			x: (p.x + 92 + n) / 2,
			y: (p.baseY + v) / 2,
			phase: 0
		}, o = r + 9 + Math.floor(t() * 6)), d.pairs.push(x), r++, n += 336;
	}
	return d.reset(0), d;
}
// src/weblab-flappy/index.ts
var st = 1 / 120, ct = .5, lt = .65, ut = 450, dt = (e, t = {}) => {
	let n = (
	// src/arcade/store.ts
	function(e) {
		let t = /* @__PURE__ */ new Map(), n = (t) => `weblab-arcade:${e}:${t}`;
		return {
			get(e) {
				try {
					return localStorage.getItem(n(e)) ?? t.get(e) ?? null;
				} catch {
					return t.get(e) ?? null;
				}
			},
			set(e, r) {
				t.set(e, r);
				try {
					localStorage.setItem(n(e), r);
				} catch {}
			},
			getNumber(e) {
				let t = Number(this.get(e));
				return Number.isFinite(t) && t > 0 ? Math.floor(t) : 0;
			}
		};
	})("weblab-flappy"), r = (
	// src/arcade/audio.ts
	function() {
		let e = null, t = null, n = null, r = !1, i = (n, r, i) => {
			let a = e.createGain();
			return a.gain.setValueAtTime(1e-4, n), a.gain.exponentialRampToValueAtTime(i, n + .008), a.gain.exponentialRampToValueAtTime(1e-4, n + r), a.connect(t), a;
		}, a = () => e !== null && !r && e.state === "running";
		return {
			get muted() {
				return r;
			},
			setMuted(e) {
				r = e;
			},
			unlock() {
				try {
					if (!e) {
						e = new AudioContext(), t = e.createGain(), t.gain.value = .5, t.connect(e.destination), n = e.createBuffer(1, e.sampleRate / 2, e.sampleRate);
						let r = n.getChannelData(0);
						for (let e = 0; e < r.length; e++) r[e] = Math.random() * 2 - 1;
					}
					e.state !== "running" && e.resume().catch(() => {});
				} catch {
					e = null;
				}
			},
			suspend() {
				e?.state === "running" && e.suspend().catch(() => {});
			},
			tones(t) {
				if (a()) for (let n of t) {
					let t = e.currentTime + (n.at ?? 0), r = e.createOscillator();
					r.type = n.type ?? "sine", r.frequency.setValueAtTime(n.from, t), n.to && r.frequency.exponentialRampToValueAtTime(n.to, t + n.length), r.connect(i(t, n.length, n.volume ?? .25)), r.start(t), r.stop(t + n.length + .02);
				}
			},
			noise(t, r, o = .25) {
				if (!a()) return;
				let s = e.currentTime, c = e.createBufferSource();
				c.buffer = n;
				let l = e.createBiquadFilter();
				l.type = "lowpass", l.frequency.setValueAtTime(r, s), l.frequency.exponentialRampToValueAtTime(r / 5, s + t), c.connect(l).connect(i(s, t, o)), c.start(s), c.stop(s + t + .02);
			},
			destroy() {
				e?.close().catch(() => {}), e = null;
			}
		};
	})(), i = ((e) => ({
		button: () => e.tones([{
			type: "triangle",
			from: 520,
			to: 780,
			length: .08,
			volume: .2
		}]),
		flap: () => {
			let t = 300 + Math.random() * 40;
			e.tones([{
				from: t,
				to: t * 2.1,
				length: .1,
				volume: .2
			}]), e.noise(.06, 1500, .05);
		},
		score: (t) => {
			let n = t % 10 ? 880 : 1047;
			e.tones([{
				type: "triangle",
				from: n,
				length: .1,
				volume: .18
			}, {
				type: "triangle",
				from: n * 1.5,
				at: .07,
				length: .2,
				volume: .18
			}]);
		},
		bonus: () => e.tones([
			523,
			659,
			784,
			1047
		].map((e, t) => ({
			type: "triangle",
			from: e,
			at: t * .06,
			length: .18,
			volume: .18
		}))),
		shield: () => {
			e.noise(.22, 2600, .22), e.tones([{
				type: "square",
				from: 420,
				to: 160,
				length: .2,
				volume: .08
			}]);
		},
		hit: () => {
			e.noise(.3, 1800, .4), e.tones([{
				type: "sawtooth",
				from: 340,
				to: 60,
				length: .35,
				volume: .16
			}, {
				type: "triangle",
				from: 1400,
				to: 900,
				at: .03,
				length: .2,
				volume: .1
			}]);
		},
		splash: () => {
			e.noise(.45, 1100, .32), e.tones([
				{
					from: 190,
					to: 70,
					length: .25,
					volume: .25
				},
				{
					from: 320,
					to: 640,
					at: .2,
					length: .09,
					volume: .1
				},
				{
					from: 420,
					to: 820,
					at: .32,
					length: .08,
					volume: .08
				}
			]);
		},
		record: () => e.tones([
			523,
			659,
			784,
			1047,
			784,
			1047,
			1319
		].map((e, t) => ({
			type: "triangle",
			from: e,
			at: t * .1,
			length: .3,
			volume: .2
		})))
	}))(r), a = ot(480), _ = matchMedia("(prefers-reduced-motion: reduce)").matches, T = document.createElement("div");
	T.style.cssText = "display:block;position:relative;width:100%;height:100%", e.append(T);
	let E = "ready", D = t.locale ?? (/^en/i.test(document.documentElement.lang) ? "en" : "sq"), O = n.getNumber("best"), k = O, A = n.get("muted") === "1", j = null, M = !1, N = !1, P = !1, F = !0, I = 0, L = 0, R = 0, z = 0, B = function(e, t) {
		let n = e.attachShadow({ mode: "open" });
		n.innerHTML = `<style>${nt}</style>${rt}`;
		let r = (e) => n.querySelector(`[data-id="${e}"]`), i = n.querySelector(".game"), a = n.querySelector("canvas"), o, s = !0, c = -1, l = 0;
		for (let e of [
			"exit",
			"exit2",
			"exit3"
		]) r(e).hidden = !t.canExit, r(e).addEventListener("click", () => t.onAction("exit"));
		for (let e of [
			"sound",
			"pause",
			"play",
			"resume",
			"restart",
			"again",
			"share"
		]) r(e).addEventListener("click", () => t.onAction(e));
		r("lang").addEventListener("click", (e) => {
			let n = e.target.dataset.lang;
			n && t.onLocale(n);
		});
		let u = (e) => i.classList.toggle("touch", e);
		u(matchMedia("(hover: none), (pointer: coarse)").matches), i.addEventListener("pointerdown", (e) => u(e.pointerType === "touch"), !0);
		function d() {
			r("sound").innerHTML = s ? Y.mute : Y.sound, r("sound").setAttribute("aria-label", s ? o.soundOn : o.soundOff), r("sound").title = s ? o.soundOn : o.soundOff;
		}
		let f = (e, t) => {
			e.classList.remove(t), e.offsetWidth, e.classList.add(t);
		}, p = {
			game: i,
			canvas: a,
			setTexts(e, t) {
				o = e, i.lang = t, i.setAttribute("aria-label", o.gameLabel), n.querySelectorAll("[data-text]").forEach((e) => e.textContent = o[e.dataset.text]), n.querySelectorAll("[data-label]").forEach((e) => {
					e.setAttribute("aria-label", o[e.dataset.label]), e.tagName === "BUTTON" && (e.title = o[e.dataset.label]);
				}), n.querySelectorAll("[data-lang]").forEach((e) => e.setAttribute("aria-pressed", String(e.dataset.lang === t))), d();
			},
			setMuted(e) {
				s = e, d();
			},
			show(e) {
				for (let t of [
					"start",
					"paused",
					"over"
				]) r(t).classList.toggle("on", t === e);
				let n = e === null;
				i.classList.toggle("playing", n), r("pause").hidden = !n, r("hud").hidden = e === "start" || e === "over", r("lang").hidden = !t.languageSwitch || e !== "start", e !== "over" && cancelAnimationFrame(l);
			},
			ready: (e) => {
				r("ready").classList.toggle("on", e);
			},
			setBest(e) {
				r("hi").textContent = r("startBestValue").textContent = String(e), r("startBest").hidden = r("hiLine").hidden = e === 0;
			},
			setScore(e) {
				e !== c && (c = e, r("points").textContent = String(e));
			},
			popScore: () => f(r("points"), "pop"),
			goldScore: (e) => r("points").classList.toggle("gold", e),
			toast(e) {
				r("toast").textContent = e, f(r("toast"), "show");
			},
			clearToast: () => r("toast").classList.remove("show"),
			count(e) {
				r("count").hidden = e === 0, e && r("count").replaceChildren(Object.assign(document.createElement("span"), { textContent: String(e) }));
			},
			gameOver(e, t, n) {
				r("over").classList.toggle("isRecord", n), r("badge").hidden = !n, r("finalBest").textContent = String(t), r("share").textContent = o.share, r("live").textContent = `${o.over}. ${o.score}: ${e}. ${n ? o.record : `${o.best}: ${t}`}`, p.show("over");
				let i = performance.now(), a = (t) => {
					let n = Math.min(1, Math.max(0, (t - i) / 600));
					r("final").textContent = String(Math.round(e * (1 - (1 - n) ** 3))), n < 1 && (l = requestAnimationFrame(a));
				};
				l = requestAnimationFrame(a);
			},
			shared: () => {
				r("share").textContent = o.copied;
			},
			focus: (e) => (e ? r(e) : i).focus({ preventScroll: !0 }),
			destroy() {
				cancelAnimationFrame(l), n.replaceChildren();
			}
		};
		return p;
	}(T, {
		canExit: !!(t.onExit || t.gamesUrl),
		languageSwitch: t.languageSwitch ?? !1,
		onLocale(e) {
			D = e, ne();
		},
		onAction(e) {
			if (e === "sound") return tn.setMuted(N ? !A : !1);
			e === "again" && performance.now() - R < ut || (H(), i.button(), e === "exit" ? (q(), t.onExit ? t.onExit() : t.gamesUrl && location.assign(t.gamesUrl)) : e === "pause" ? W() : e === "resume" ? K() : e === "share" ? ue() : U());
		}
	});
	function ne() {
		B.setTexts(V[D], D), j?.setLabels(V[D]);
	}
	function H() {
		N || B.setMuted(A), N = !0, r.unlock();
	}
	function re(e) {
		e === "playing" && (z = performance.now()), e !== E && (E = e, t.onStateChange?.(e));
	}
	function U() {
		if (M) return;
		if (!j) {
			P = !0;
			return;
		}
		let e = E !== "ready";
		q(), k = O, a.reset(O), j.reset(e), I = L = 0, B.count(0), B.clearToast(), B.goldScore(!1), B.setScore(0), B.show(null), B.ready(!0), B.focus(null), re("playing"), J();
	}
	function W() {
		if (E !== "playing" || a.dead) return;
		let e = document.activeElement === T;
		I = 0, B.count(0), B.ready(!1), q(), re("paused"), B.show("paused"), e && B.focus("resume"), J(), r.suspend();
	}
	function K() {
		E === "paused" && (r.unlock(), B.show(null), B.focus(null), a.waiting ? B.ready(!0) : (I = 3, B.count(3)), re("playing"), J());
	}
	function q() {
		E === "ready" || a.score <= O || (O = Math.max(a.score, n.getNumber("best")), n.set("best", String(O)), B.setBest(O));
	}
	async function ue() {
		let e = V[D].shareText(a.score), n = t.shareUrl ?? location.href.split("#")[0];
		try {
			navigator.share && matchMedia("(pointer: coarse)").matches ? await navigator.share({
				title: "WebLab Flappy",
				text: e,
				url: n
			}) : (await navigator.clipboard.writeText(`${e} ${n}`), B.shared());
		} catch {}
	}
	function de(e) {
		switch (j.onEvent(e), e.type) {
			case "flap": return i.flap();
			case "score": return i.score(e.score), B.setScore(e.score), B.popScore();
			case "record": return i.bonus(), B.goldScore(!0), B.toast(V[D].recordLive);
			case "buddy": return i.bonus();
			case "shieldUsed": return i.shield();
			case "hit": return i.hit(), B.clearToast();
			case "splash": i.splash(), L = lt;
		}
	}
	let et = (
	// src/arcade/loop.ts
	function(e) {
		let t = 0, n = 0, r = (i) => {
			t = requestAnimationFrame(r);
			let a = Math.min(.05, Math.max(0, (i - n) / 1e3));
			n = i, e(a);
		};
		return {
			get running() {
				return t !== 0;
			},
			set(e) {
				e !== (t !== 0) && (e ? (n = performance.now(), t = requestAnimationFrame(r)) : (cancelAnimationFrame(t), t = 0));
			}
		};
	})((e) => {
		if (j) {
			if (E === "playing" && I > 0) {
				let t = Math.ceil(I);
				I = Math.max(0, I - e / ct);
				let n = Math.ceil(I);
				n !== t && B.count(n), j.draw();
			} else {
				if (E === "playing") {
					let t = Math.max(1, Math.ceil(e / st - 1e-6));
					for (let n = 0; n < t; n++) a.step(e / t);
					for (let e of a.events) de(e);
					a.events.length = 0;
				}
				j.step(e, E !== "ready"), j.draw(), L > 0 && (L -= e) <= 0 && function() {
					let e = a.score, n = e > k;
					q(), n && (j.celebrate(), i.record()), R = performance.now(), re("over"), B.gameOver(e, O, n), B.focus("again"), t.onGameOver?.({
						score: e,
						best: O,
						isRecord: n
					});
				}();
			}
		}
	});
	function J() {
		et.set(!M && j !== null && F && !document.hidden && E !== "paused");
	}
	let X = function(e, t) {
		let n = new AbortController(), { signal: r } = n, i = (e) => {
			let t = e.composedPath()[0];
			return t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
		};
		return window.addEventListener("keydown", (e) => {
			e.ctrlKey || e.metaKey || e.altKey || i(e) || !t.capturing() || (v.has(e.code) ? (e.preventDefault(), e.repeat || t.tap()) : e.code !== "KeyP" && e.code !== "Escape" || e.repeat || (e.preventDefault(), t.pause()));
		}, { signal: r }), window.addEventListener("keyup", (e) => {
			t.capturing() && e.code === "Space" && !i(e) && e.preventDefault();
		}, { signal: r }), e.addEventListener("pointerdown", (e) => {
			e.button === 0 && t.capturing() && t.tap();
		}, { signal: r }), e.addEventListener("touchmove", (e) => {
			t.capturing() && e.cancelable && e.preventDefault();
		}, {
			signal: r,
			passive: !1
		}), e.addEventListener("contextmenu", (e) => {
			t.capturing() && e.preventDefault();
		}, { signal: r }), { destroy: () => n.abort() };
	}(B.canvas, {
		capturing: () => E === "playing",
		tap: function() {
			E !== "playing" || a.dead || (H(), I = 0, B.count(0), B.ready(!1), a.flap());
		},
		pause: W
	}), it = new AbortController(), { signal: Z } = it;
	B.game.addEventListener("keydown", (e) => {
		if (E === "playing") return;
		let t = e.target.tagName === "BUTTON";
		if (e.repeat && (e.code === "Space" || e.code === "Enter")) return e.preventDefault();
		E === "paused" && (e.code === "KeyP" || e.code === "Escape") ? (e.preventDefault(), e.stopPropagation(), H(), K()) : t || e.code !== "Space" && e.code !== "Enter" && e.code !== "ArrowUp" || E !== "ready" || (e.preventDefault(), e.stopPropagation(), H(), U());
	}, { signal: Z }), document.addEventListener("visibilitychange", () => {
		document.hidden && W(), J();
	}, { signal: Z }), window.addEventListener("blur", W, { signal: Z }), window.addEventListener("pagehide", q, { signal: Z });
	let Q = 0, $ = 0, at = () => {
		let { clientWidth: e, clientHeight: t } = T;
		j && e && t && (e !== Q || t !== $) && (Q = e, $ = t, E === "playing" && !a.waiting && W(), j.resize(e, t), j.draw());
	}, dt = new ResizeObserver(at);
	dt.observe(T);
	let en = new IntersectionObserver((e) => {
		let t = e[e.length - 1];
		F = t.isIntersecting, t.intersectionRatio < .35 && (t.time > z ? W() : (en.unobserve(T), en.observe(T))), J();
	}, { threshold: [0, .35] });
	en.observe(T), ne(), B.setBest(O), B.show("start"), t.autoFocus && B.focus(null), tt().then((e) => {
		M || (j = function(e, t, n, r) {
			let i = e.getContext("2d", { alpha: !1 }), a = function(e) {
				let t = 0, n = 0, r = 1, i = structuredClone(y[0]), a = 0, s = 0, c = 0, l = (e, t, n, r) => {
					for (let i = Math.floor(e / t) - 1; i * t - e < n + t; i++) r(i, i * t - e);
				}, u = (e) => 640 + Math.sin((e + s) * .031) * 2.4 + Math.sin((e + s) * .013 + c * 1.7) * 3;
				function d(e, t, n, r, a, o) {
					let c = 640 / r, u = x(i.cloud, .3 + i.night * .2);
					e.save(), e.scale(r, r), l(s * n / r, 118, t / r, (t, n) => {
						let r = 74 + S(t + a) * 88;
						e.fillStyle = x(o), e.beginPath();
						let i = Math.floor(S(t + a + 19) * 4);
						if (i === 0) e.moveTo(n + 42, c - r), e.lineTo(n + 70, c - r), e.lineTo(n + 70, c - r * .62), e.lineTo(n + 112, c + 6), e.lineTo(n, c + 6), e.lineTo(n + 42, c - r * .62), e.closePath(), e.roundRect(n + 36, c - r - 8, 40, 10, 5), e.fill(), e.fillStyle = u, e.beginPath(), e.moveTo(n + 32, c - r * .36), e.lineTo(n + 80, c - r * .36), e.lineTo(n + 100, c), e.lineTo(n + 12, c), e.fill();
						else if (i === 1) {
							e.roundRect(n + 14, c - r, 66, r + 6, 6), e.fill(), e.fillStyle = u;
							for (let t = 0; t < Math.floor(r / 20) - 1; t++) e.fillRect(n + 24, c - r + 12 + t * 20, t % 3 == 1 ? 30 : 46, 6);
						} else if (i === 2) {
							let t = c - r * .8;
							e.roundRect(n + 4, t, 104, r * .8 + 6, 7), e.fill(), e.fillStyle = u, e.fillRect(n + 4, t + 14, 104, 4), e.fillRect(n + 16, t + 28, 34, 26), e.fillRect(n + 58, t + 28, 38, 6), e.fillRect(n + 58, t + 40, 26, 6);
						} else {
							for (let i = 0; i < 3; i++) e.roundRect(n + 10 + i * 32, c - r * (.6 + S(t + i) * .35), 23, r, 11);
							e.fill();
						}
					}), e.restore();
				}
				let f = (e, t, n) => {
					e.beginPath();
					for (let r = -10; r <= t + 20; r += 18) e.lineTo(r, u(r) + n);
				};
				return {
					setStage(e, i = !1) {
						let a = e % y.length;
						(a !== n || i) && (t = i ? a : n, n = a, r = +!!i, p());
					},
					step(e, t) {
						c += e, s += t * e, a += (14 + t * .07) * e, r < 1 && (r = Math.min(1, r + e / 2.4), p());
					},
					wave: u,
					drawSky(t, n, r) {
						let o = t.createLinearGradient(0, r, 0, 640);
						o.addColorStop(0, x(i.top)), o.addColorStop(1, x(i.bottom)), t.fillStyle = o, t.fillRect(0, r, n, 640 - r + 8), function(t, n, r) {
							let a = n * .5, o = Math.hypot(n, 640 - r), s = e ? 0 : c * .02;
							t.fillStyle = x(i.cloud, .1 - i.night * .055), t.beginPath();
							for (let e = 0; e < 18; e++) {
								let n = s + e / 18 * Math.PI * 2;
								t.moveTo(a, 396.8), t.lineTo(a + Math.cos(n) * o, 396.8 + Math.sin(n) * o), t.lineTo(a + Math.cos(n + .175) * o, 396.8 + Math.sin(n + .175) * o);
							}
							t.fill();
						}(t, n, r), function(e, t, n) {
							if (!(i.night < .05)) for (let r = 0; r < 38; r++) {
								let a = .45 + .55 * Math.sin(c * (1 + S(r)) + r);
								e.fillStyle = `rgba(255,255,255,${Math.max(0, i.night * a * .8).toFixed(3)})`;
								let o = 1 + S(r + 50) * 1.8;
								e.fillRect(S(r + 9) * t, n + S(r + 90) * (640 - n) * .7, o, o);
							}
						}(t, n, r), function(t, n, r) {
							t.strokeStyle = x(i.cloud, .24 + i.night * .1), t.lineWidth = 5, t.lineCap = t.lineJoin = "round", l(s * .06, 210, n, (n, i) => {
								t.save(), t.translate(i + S(n + 3) * 80, r + (640 - r) * (.1 + S(n) * .55) + (e ? 0 : Math.sin(c * .7 + n) * 6)), t.rotate((S(n + 7) - .5) * .5), t.beginPath();
								let a = (n % 4 + 4) % 4;
								if (a === 0) t.arc(0, 0, 18, 0, 7), t.moveTo(-8, 18), t.lineTo(-16, 34);
								else if (a === 1) t.roundRect(-30, -21, 60, 42, 5), t.moveTo(-30, -8), t.lineTo(30, -8);
								else if (a === 2) t.moveTo(-17, -12), t.lineTo(-31, 0), t.lineTo(-17, 12), t.moveTo(5, -18), t.lineTo(-5, 18), t.moveTo(17, -12), t.lineTo(31, 0), t.lineTo(17, 12);
								else {
									for (let e = 0; e <= 6; e++) t.lineTo(Math.cos(e * Math.PI / 3) * 19, Math.sin(e * Math.PI / 3) * 19);
									t.moveTo(19, 0), t.lineTo(34, 0), t.moveTo(46, 0), t.arc(40, 0, 6, 0, 7);
								}
								t.stroke(), t.restore();
							});
						}(t, n, r), function(e, t, n) {
							for (let [r, o, s, c] of [[
								.5,
								330,
								.7,
								.4
							], [
								1,
								430,
								1.1,
								.75
							]]) e.fillStyle = x(i.cloud, c), l(a * r, o, t, (t, r) => {
								let i = s * (.75 + S(t * 3 + o) * .5), a = n + (640 - n) * (.08 + S(t + o) * .5);
								r += S(t + 5) * 120, e.beginPath(), e.roundRect(r, a - 13 * i, 118 * i, 26 * i, 13 * i), e.moveTo(r + 65 * i, a - 13 * i), e.arc(r + 42 * i, a - 13 * i, 23 * i, 0, 7), e.moveTo(r + 91 * i, a - 9 * i), e.arc(r + 74 * i, a - 9 * i, 17 * i, 0, 7), e.fill();
							});
						}(t, n, r), d(t, n, .12, .8, 21, i.far), d(t, n, .28, 1.05, 77, i.near);
					},
					drawPool(t, n, r) {
						f(t, n, 0), t.lineTo(n + 20, r), t.lineTo(-10, r);
						let a = t.createLinearGradient(0, 640, 0, 810);
						a.addColorStop(0, x(i.pool)), a.addColorStop(1, x(i.deep)), t.fillStyle = a, t.fill(), t.textAlign = "left", t.textBaseline = "alphabetic", t.font = "600 15px ui-monospace,Menlo,Consolas,monospace";
						for (let i = 0, a = 690; a < r + 10; i++, a += 46) t.fillStyle = `rgba(255,255,255,${Math.max(.08, .26 - i * .05)})`, l(s + i * 70, 210, n, (n, r) => t.fillText(C[Math.floor(S(n * 7 + i * 31) * C.length)], r + S(n + i) * 50, a + (e ? 0 : Math.sin(c * 1.3 + n * 2) * 3)));
						t.lineWidth = 2, t.strokeStyle = "rgba(255,255,255,.5)", l(s, 64, n, (e, n) => {
							let i = (c * (.14 + S(e) * .14) + S(e + 4)) % 1;
							t.beginPath(), t.arc(n + S(e + 8) * 50 + Math.sin(c * 2 + e) * 3, r + 8 + (656 - r - 8) * i, 2 + S(e + 12) * 4, 0, 7), t.stroke();
						}), t.lineJoin = "round", f(t, n, 6), t.lineWidth = 8, t.strokeStyle = "#fff", t.stroke(), f(t, n, 0), t.lineWidth = 4.5, t.strokeStyle = o, t.stroke();
					},
					clipAtSurface(e, t, n) {
						e.beginPath();
						for (let n = -90; n <= 90; n += 10) e.lineTo(t + n, u(t + n) + 2);
						let r = 640 + (n ? -300 : 200);
						e.lineTo(t + 90, r), e.lineTo(t - 90, r), e.clip();
					}
				};
				function p() {
					let e = r * r * (3 - 2 * r);
					for (let r of b) for (let a = 0; a < 3; a++) i[r][a] = y[t][r][a] + (y[n][r][a] - y[t][r][a]) * e;
					i.night = y[t].night + (y[n].night - y[t].night) * e;
				}
			}(r), _ = function() {
				let e = {
					wing: 0,
					rise: 0,
					stretch: 1,
					slosh: 0,
					wave: 1,
					dazed: 0,
					fly: 0,
					face: "happy",
					time: 0
				}, t = 0, n = 0, r = 9, i = 0, a = "happy";
				return {
					pose: e,
					show(e, t) {
						a = e, i = t;
					},
					flap() {
						r = 0, t += 2.6, n -= 1.5;
					},
					hit() {
						t = -6, n += 9;
					},
					splash() {
						t = -5, n -= 6;
					},
					reset() {
						e.dazed = i = 0, r = 9;
					},
					step(o, s, c) {
						e.time += o, r += o;
						let l = c && !s.waiting && !s.dead, u = l ? Math.max(-1, Math.min(1, -s.hero.vy / 430)) : 0;
						e.rise = w(e.rise, u, 16, o), e.fly = w(e.fly, +!!c, 6, o), e.wave = w(e.wave, +(!c && e.time % 4.2 < 2.8), 8, o), e.dazed = w(e.dazed, +!!s.landed, 9, o);
						let d = l ? r < .1 ? -1 : u < -.2 ? 1 : .55 : Math.sin(e.time * 6.8) * .75;
						e.wing = w(e.wing, s.dead ? .8 : d, r < .1 ? 42 : 11, o), t += ((1 + Math.max(0, -u) * .05 - e.stretch) * 420 - t * 19) * o, e.stretch = Math.max(.65, Math.min(1.3, e.stretch + t * o));
						let f = -Math.tan(Math.max(-.5, Math.min(.5, s.landed ? 0 : s.hero.angle))) * .45;
						n += ((f + Math.sin(e.time * 4) * .02 - e.slosh) * 130 - n * 6) * o, e.slosh = Math.max(-.3, Math.min(.3, e.slosh + n * o)), i -= o, s.dead ? e.face = s.landed || s.freeze <= 0 ? "dizzy" : "squeeze" : i > 0 ? e.face = a : l && u < -.8 ? e.face = "wow" : l && s.score >= 20 ? e.face = "focused" : !c && e.time % 4.2 > 3.1 && e.time % 4.2 < 3.9 ? e.face = "wow" : e.face = "happy";
					}
				};
			}(), v = function() {
				let e = Array.from({ length: ae }, () => ({
					kind: "puff",
					x: 0,
					y: 0,
					vx: 0,
					vy: 0,
					g: 0,
					life: 0,
					age: 1,
					size: 0,
					color: "",
					spin: 0,
					text: ""
				})), t = 0, n = (n) => {
					Object.assign(e[t], {
						vx: 0,
						vy: 0,
						g: 0,
						color: "#fff",
						spin: 0,
						text: "",
						age: 0
					}, n), t = (t + 1) % ae;
				}, r = (e, t) => e + Math.random() * (t - e);
				return {
					clear: () => e.forEach((e) => e.age = e.life = 0),
					flap(e, t) {
						for (let i = 0; i < 6; i++) n({
							kind: i % 2 ? "bubble" : "puff",
							x: e + r(-16, 12),
							y: t + r(-4, 6),
							vx: r(-90, -10),
							vy: r(70, 190),
							g: -160,
							life: r(.35, .65),
							size: r(2.5, 6)
						});
					},
					bubble: (e, t, i) => n({
						kind: "bubble",
						x: e,
						y: t,
						vx: r(-14, 14),
						vy: r(-60, -30),
						life: r(.6, 1.1),
						size: i
					}),
					burst(e, t, i, a, o, s = 1) {
						for (let c = 0; c < a; c++) {
							let a = r(-Math.PI, 0), l = r(120, 380) * s;
							n({
								kind: e,
								x: t,
								y: i,
								vx: Math.cos(a) * l,
								vy: Math.sin(a) * l,
								g: e === "confetti" ? 420 : 900,
								life: r(.5, 1.1) * (e === "confetti" ? 1.6 : 1),
								size: r(3, 7),
								color: o[c % o.length],
								spin: r(-9, 9)
							});
						}
					},
					sparkle(e, t, i, a) {
						for (let o = 0; o < i; o++) {
							let s = o / i * 6.283 + r(-.3, .3), c = r(90, 190);
							n({
								kind: "star",
								x: e,
								y: t,
								vx: Math.cos(s) * c,
								vy: Math.sin(s) * c,
								g: 120,
								life: r(.35, .6),
								size: r(2.5, 4.5),
								color: a[o % a.length]
							});
						}
					},
					rain(e, t, i, a) {
						for (let o = 0; o < i; o++) n({
							kind: "confetti",
							x: r(0, e),
							y: t - r(0, 160),
							vx: r(-40, 40),
							vy: r(60, 150),
							g: 60,
							life: r(1.8, 2.8),
							size: r(4, 7),
							color: a[o % a.length],
							spin: r(-8, 8)
						});
					},
					ring: (e, t, r, i = "#fff") => n({
						kind: "ring",
						x: e,
						y: t,
						size: r,
						color: i,
						life: .45
					}),
					text: (e, t, r, i = "#fff", a = 20) => n({
						kind: "text",
						x: e,
						y: t,
						text: r,
						color: i,
						size: a,
						vy: -62,
						life: .95
					}),
					step(t, n) {
						for (let r of e) r.age >= r.life || (r.age += t, r.vy += r.g * t, r.x += r.vx * t - (r.kind === "text" || r.kind === "ring" ? 0 : n * .35 * t), r.y += r.vy * t);
					},
					draw(t) {
						for (let n of e) {
							if (n.age >= n.life) continue;
							let e = n.age / n.life;
							t.globalAlpha = Math.min(1, (1 - e) * 2.2), t.fillStyle = t.strokeStyle = n.color, n.kind === "star" ? m(t, n.x, n.y, n.size * 1.4, n.color, 1.6) : n.kind === "text" ? (t.font = `800 ${n.size}px "Inter Tight Variable","Inter Tight",system-ui,sans-serif`, t.textAlign = "center", t.lineJoin = "round", t.lineWidth = n.size * .28, t.strokeStyle = "#0b0c16", t.strokeText(n.text, n.x, n.y), t.fillText(n.text, n.x, n.y)) : n.kind === "confetti" ? (t.save(), t.translate(n.x, n.y), t.rotate(n.spin * n.age), t.scale(1, Math.cos(n.spin * n.age * 1.3)), t.fillRect(-n.size, -n.size / 2, n.size * 2, n.size), t.restore()) : (t.beginPath(), t.arc(n.x, n.y, n.size * (n.kind === "ring" ? .3 + .7 * Math.sqrt(e) : n.kind === "splash" ? 1 - e * .5 : 1 + e * .6), 0, 7), n.kind === "ring" || n.kind === "bubble" ? (t.lineWidth = n.kind === "ring" ? 7 * (1 - e) : 1.8, t.stroke()) : t.fill());
						}
						t.globalAlpha = 1;
					}
				};
			}(), T = {
				y: new Float32Array(oe).fill(n.hero.y),
				t: 0,
				i: 0
			}, E = {
				green: 0,
				blue: 0
			}, D = {
				w: 480,
				top: 0,
				bottom: 720,
				scale: 1,
				dpr: 1,
				portrait: !0
			}, O = 0, k = 0, A = 0, j = 0, M = {
				shield: "",
				wide: ""
			};
			return {
				view: D,
				resize: function(t, r) {
					D.dpr = Math.min(2, window.devicePixelRatio || 1);
					let i = Math.min(r / 688, t / 360), a = r / i;
					D.portrait = t < r * 1.05;
					let o = Math.min(a - 640, Math.max(48, a * .17));
					D.scale = i, D.w = t / i, D.bottom = 640 + o, D.top = D.bottom - a, e.width = Math.round(t * D.dpr), e.height = Math.round(r * D.dpr), n.resize(D.w);
				},
				step: function(e, t) {
					let r = t && !n.dead;
					O = t ? Math.min(1, O + e / .6) : 0, k = Math.max(0, k - e * 2.6), A = Math.max(0, A - e * 3.2), j = Math.max(0, j - e * 2.4);
					let i = r ? n.speed : t ? 0 : 40;
					for (n.freeze <= 0 && (a.step(e, i), _.step(e, n, t)), v.step(e, i), n.landed && Math.random() < e * 5 && v.bubble(n.hero.x + Math.random() * 40 - 20, 636, 2 + Math.random() * 3), T.t += e; T.t > 1 / 120;) T.t -= 1 / 120, T.i = (T.i + 1) % oe, T.y[T.i] = n.hero.y;
					for (let t of ["green", "blue"]) {
						let i = r && (t === "green" ? n.shield : n.wideLeft > 0);
						E[t] += (+!!i - E[t]) * (1 - Math.exp(-7 * e));
					}
				},
				draw: function() {
					let { w: e, top: y, bottom: b, scale: x, dpr: S } = D, C = _.pose.time, w = function() {
						let e = le(O), t = 640 - D.top, r = D.portrait ? Math.min(4, t / 235, D.w / 116) : Math.min(5, t / 160, D.w / 210), i = D.w * (D.portrait ? .5 : .74), a = D.top + t * (D.portrait ? .53 : .55), o = Math.sin(_.pose.time * 2) * 3 * r;
						return {
							x: i + (n.hero.x - i) * e,
							y: a + o + (n.hero.y - a - o) * e,
							zoom: r + (1 - r) * e,
							k: e
						};
					}();
					if (i.setTransform(x * S, 0, 0, x * S, 0, -y * x * S), k > 0 && !r) {
						let t = k * k * 7, n = 1 + 2 * t / Math.min(e, b - y);
						i.translate(e / 2 + Math.sin(C * 71) * t * .9, 320 + Math.cos(C * 83) * t * .9), i.scale(n, n), i.translate(-e / 2, -320);
					}
					i.imageSmoothingQuality = "high", a.drawSky(i, e, y - 10);
					let M = 1 - le(Math.min(1, n.time / .55));
					if (!n.waiting) for (let t of n.pairs) t.x < e && t.x > -100 && ie(i, t, y - 10, n.score || n.dead ? 0 : M, C);
					a.drawPool(i, e, b + 10);
					let N = n.buddy;
					if (t.setScale(l * x * S), N && (i.save(), i.translate(N.x, N.y + Math.sin(N.phase * 3) * 5), h(i, t, N.kind, N.phase, .6), g(i, 33, N.phase, G[N.kind]), i.restore()), function(e) {
						let r = 0;
						for (let a of ["green", "blue"]) {
							let o = E[a];
							if (o < .02) continue;
							r++;
							let s = T.y[(T.i - r * 14 + oe) % oe];
							i.save(), i.translate(n.hero.x - 18 - r * 38 - (1 - o) * 200, s + 8), h(i, t, a, e + r, 1, 1, .1), i.restore();
						}
					}(C), w.k < .7) {
						let e = w.k * 420;
						t.setScale(l * w.zoom * x * S);
						for (let [n, r] of [["green", -1], ["blue", 1]]) i.save(), i.translate(w.x + r * ((D.portrait ? 40 : 52) * w.zoom + e), w.y + (17 + Math.sin(C * 2.3 + r * 1.3) * 4) * w.zoom), i.scale(w.zoom * .72, w.zoom * .72), h(i, t, n, C * .7 + r, .6, 1, r * .07), i.restore();
					}
					t.setScale(c * w.zoom * x * S);
					let P = _.pose.dazed, F = () => {
						i.save(), i.translate(w.x, w.y + (n.landed ? a.wave(w.x) - 640 + Math.sin(C * 2.2) * 2 : 0)), i.scale(w.zoom, w.zoom), i.save();
						let e = n.hero.angle;
						i.rotate(n.landed ? (e - Math.round(e / 6.2832) * 6.2832) * (1 - P) + Math.sin(C * 2.2) * .1 * P : e * w.k), function(e, t, n) {
							e.save(), e.scale(c, c), e.lineCap = e.lineJoin = "round";
							let r = Math.sin(n.time * 2.6) * .012 * (1 - n.fly);
							e.scale(1 / Math.sqrt(n.stretch) - r, n.stretch + r), e.translate(-u.x, -u.y);
							let i = Math.sin(n.time * 7) * .12, a = ["footL", "footR"].map((e, t) => {
								let r = t ? 1 : -1;
								return {
									name: e,
									hip: [t ? 588 : 452, 770],
									x: (t ? 626 : 410) - n.fly * 20 - n.rise * 10 + r * n.dazed * 24,
									y: 822 - n.rise * 10 + r * i * 40 * n.fly,
									r: n.fly * (.2 + n.rise * .18) + r * i + r * n.dazed * .3
								};
							}), l = (n.wing + 1) / 2, m = Math.sin(n.time * 24) * 16 * Math.max(0, -n.rise) * n.fly, h = f([176, 712], [150, 398], l), g = f([870, 712], [892, 398], l);
							h = [h[0], h[1] + m], g = [g[0], g[1] - m], h = f(h, [237, 648], n.wave), g = f(g, [789 + Math.sin(n.time * 7) * 26, 284 + Math.abs(Math.sin(n.time * 7)) * 8], n.wave), h = f(h, [160, 560], n.dazed), g = f(g, [880, 560], n.dazed);
							let _ = [d(345, 312, n.wave), d(545, 612, n.wave)], v = [d(695, 700, n.wave), d(545, 520, n.wave)], y = [(h[0] + _[0]) / 2 - 14, (h[1] + _[1]) / 2 + 26], b = f([(g[0] + v[0]) / 2 + 14, (g[1] + v[1]) / 2 + 26], [g[0], d(v[1], g[1], .42) + 20], n.wave);
							for (let n of [!0, !1]) {
								for (let r of a) p(e, r.hip, [(r.hip[0] + r.x) / 2, (r.hip[1] + r.y) / 2], [r.x - 4, r.y - 12], n ? 78 : 30, n ? "#fff" : o), e.save(), e.translate(r.x, r.y), e.rotate(r.r), n ? t.rim(e, r.name, -72, -42) : t.part(e, r.name, -72, -42), e.restore();
								for (let [r, i, a] of [[
									_,
									y,
									h
								], [
									v,
									b,
									g
								]]) n ? (p(e, r, i, a, 116, "#fff"), t.rim(e, "hand", a[0] - 54, a[1] - 54)) : (p(e, r, i, a, 68, o), p(e, r, i, a, 38, "#fdfefe"), t.part(e, "hand", a[0] - 54, a[1] - 54));
								n && t.rim(e, "body");
							}
							t.part(e, "body"), function(e, t, n) {
								let r = (e) => 628 + (e - 519) * n.slosh + Math.sin(e * .026 + n.time * 5) * 5 + Math.sin(e * .011 - n.time * 3) * 4;
								e.save(), e.beginPath(), ee.forEach(([t, n], r) => r ? e.lineTo(t, n) : e.moveTo(t, n)), e.closePath(), e.clip(), e.beginPath(), e.moveTo(260, 780);
								for (let t = 260; t <= 780; t += 26) e.lineTo(t, r(t));
								e.lineTo(780, 780), e.fillStyle = s, e.fill(), e.fillStyle = "rgba(255,255,255,.55)";
								for (let [t, i, a] of te) {
									let o = (n.time * a + t * .013) % 1, s = t + Math.sin(n.time * 2 + t) * 5;
									e.beginPath(), e.arc(s, d(752, r(s) + i, o), i * Math.min(1, o * 6, (1 - o) * 6), 0, 7), e.fill();
								}
								e.restore(), e.save(), e.translate(517, 694), e.rotate(Math.max(-.12, Math.min(.12, n.slosh * .5))), t.part(e, "code", -65, -38 + Math.sin(n.time * 3) * 2), e.restore();
							}(e, t, n), function(e, t, n) {
								e.save(), e.translate(n.fly * 14, n.face === "dizzy" ? 0 : -n.rise * 9), t.part(e, "cheekL"), t.part(e, "cheekR"), e.strokeStyle = e.fillStyle = o, e.lineWidth = 15;
								let r = (...t) => {
									e.beginPath(), t.forEach(([t, n], r) => r ? e.lineTo(t, n) : e.moveTo(t, n)), e.stroke();
								}, i = (t, n, r, i) => {
									e.beginPath(), e.ellipse(t, n, r, i, 0, 0, 7), e.fill();
								};
								switch (n.face) {
									case "happy":
										t.part(e, "eyeL"), t.part(e, "eyeR"), t.part(e, "mouth");
										break;
									case "focused":
										t.part(e, "angryL", 398, 460, 1.44), t.part(e, "angryR", 545, 460, 1.44), t.part(e, "flat", 486, 546, 1.44);
										break;
									case "wow":
										i(446, 516, 16, 23), i(594, 516, 16, 23), e.beginPath(), e.ellipse(519, 570, 20, 24, 0, 0, 7), e.fillStyle = "#d93549", e.fill(), e.stroke();
										break;
									case "squeeze":
										r([418, 500], [464, 520], [418, 540]), r([622, 500], [576, 520], [622, 540]), r([497, 570], [519, 562], [541, 570]);
										break;
									case "dizzy": r([424, 496], [466, 538]), r([466, 496], [424, 538]), r([574, 496], [616, 538]), r([616, 496], [574, 538]), e.beginPath(), e.moveTo(480, 578), e.quadraticCurveTo(500, 556, 519, 576), e.quadraticCurveTo(538, 596, 558, 572), e.stroke();
								}
								e.restore();
							}(e, t, n), e.restore();
						}(i, t, _.pose), i.restore(), n.shield && !n.dead && g(i, 48, C, G.green, .05), function(e, t, n, r) {
							if (!(n <= 0)) for (let i = 0; i < 3; i++) {
								let a = t * 4 + i * Math.PI * 2 / 3;
								m(e, Math.cos(a) * 26, r + Math.sin(a) * 7, (5 + Math.sin(a) * 1.2) * n, i === 1 ? "#6dc4fc" : "#fff", 2);
							}
						}(i, C, P, -50), i.restore();
					};
					if (n.landed) for (let e of [!1, !0]) i.save(), a.clipAtSurface(i, w.x, e), e || (i.globalAlpha = .3), F(), i.restore();
					else F();
					v.draw(i), (j > 0 && !r || A > 0) && (i.fillStyle = `rgba(255,255,255,${Math.max(r ? 0 : j * j, A)})`, i.fillRect(-20, y - 20, e + 40, b - y + 40));
				},
				onEvent: function(e) {
					let { x: t, y: r } = n.hero;
					switch (e.type) {
						case "flap":
							_.flap(), v.flap(t - 4, r + 30);
							break;
						case "score":
							v.ring(t, r, 52), v.sparkle(t, r, 8, [
								"#fff",
								"#6dc4fc",
								"#ffd34d"
							]), v.text(t + 40, r - 34, "+1", "#fff", 26), e.score % ce === 0 && (a.setStage(e.score / ce), v.rain(D.w, D.top, 40, se));
							break;
						case "record":
							_.show("happy", 2), v.rain(D.w, D.top, 50, se), v.burst("star", t, r - 30, 14, ["#ffd34d", "#fff"]);
							break;
						case "buddy":
							_.show("happy", 1.2), v.ring(e.x, e.y, 60, G[e.kind]), v.burst("star", e.x, e.y, 9, [G[e.kind], "#fff"], .8), v.text(Math.max(t + 20, 100), r - 58, e.kind === "green" ? M.shield : M.wide, "#fff", 21);
							break;
						case "shieldUsed":
							_.show("wow", .8), k = .5, j = .35, v.ring(t, r, 90, G.green), v.burst("star", e.x, e.y, 14, [
								G.green,
								"#fff",
								"#ffd34d"
							]);
							break;
						case "hit":
							_.hit(), k = 1, j = .75, v.ring(e.x, e.y, 80), v.burst("star", e.x, e.y, 10, ["#ffd34d", "#fff"]), v.burst("splash", t, r - 30, 14, ["#1677f2", "#6dc4fc"], .8);
							break;
						case "splash": _.splash(), k = Math.max(k, .4), v.ring(e.x, 640, 70), v.burst("splash", e.x, 640, 26, [
							"#1677f2",
							"#6dc4fc",
							"#fff"
						], 1.15);
					}
				},
				setLabels: (e) => {
					M = e;
				},
				reset(e) {
					_.reset(), v.clear(), T.y.fill(n.hero.y), E.green = E.blue = k = j = 0, a.setStage(0, !0), e && (A = O = 1);
				},
				celebrate: () => v.rain(D.w, D.top, 80, se),
				destroy() {
					e.width = e.height = 0;
				}
			};
		}(B.canvas, e, a, _), j.setLabels(V[D]), at(), B.game.classList.add("loaded"), J(), P && U());
	}).catch((e) => console.error("WebLab Flappy could not load its pictures", e));
	let tn = {
		get state() {
			return E;
		},
		start: U,
		pause: W,
		resume: K,
		setMuted(e) {
			N = !0, A = e, r.setMuted(e), n.set("muted", e ? "1" : "0"), r.unlock(), B.setMuted(e), i.button();
		},
		destroy() {
			M || (q(), M = !0, et.set(!1), it.abort(), dt.disconnect(), en.disconnect(), X.destroy(), r.destroy(), j?.destroy(), B.destroy(), T.remove());
		}
	};
	return r.setMuted(A), tn;
};
export { dt as createGame, dt as default };
