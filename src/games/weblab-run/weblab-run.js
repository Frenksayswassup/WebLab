// src/arcade/input.ts
var w = /* @__PURE__ */ new Set([
	"Space",
	"ArrowUp",
	"KeyW"
]), rt = /* @__PURE__ */ new Set(["ArrowDown", "KeyS"]), lt = 26, 
// src/weblab-run/config.ts
r = {
	height: 104,
	jumpSpeed: 860,
	gravity: 2400,
	shortHopSpeed: 470,
	diveGravity: 5200,
	jumpBuffer: .13
}, i = 2 * r.jumpSpeed / r.gravity, a = {
	stand: [[
		-27,
		7,
		27,
		50
	], [
		-14,
		50,
		14,
		96
	]],
	duck: [[
		-32,
		3,
		32,
		46
	]]
}, o = {
	start: 370,
	max: 920,
	ramp: 75
}, s = {
	perSecond: 10,
	milestone: 500,
	milestoneBonus: 50,
	drop: 5,
	flaskFull: 100,
	buddyTwice: 50
}, c = 1.3, l = {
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
		tagline: "Vrapo, kërce mbi pengesat dhe mblidh pikat.",
		jump: "Kërce",
		duck: "Ulu",
		pause: "Pauzë",
		tap: "Prek ekranin",
		duckHint: "Ulu!",
		games: "Lojërat",
		restart: "Nis nga fillimi",
		soundOn: "Ndiz zërin",
		soundOff: "Fik zërin",
		share: "Ndaj rezultatin",
		copied: "U kopjua",
		shareText: (e) => `Bëra ${e} pikë në WebLab Run. A më kalon dot?`,
		bonus: (e) => `+${e} bonus`,
		shield: "Mbrojtje!",
		boost: "Pikë x2",
		full: "+100 Plot!",
		gameLabel: "WebLab Run, lojë vrapimi"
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
		tagline: "Run, jump the obstacles and collect the drops.",
		jump: "Jump",
		duck: "Duck",
		pause: "Pause",
		tap: "Tap the screen",
		duckHint: "Duck!",
		games: "Games",
		restart: "Restart",
		soundOn: "Turn sound on",
		soundOff: "Turn sound off",
		share: "Share score",
		copied: "Copied",
		shareText: (e) => `I scored ${e} in WebLab Run. Can you beat me?`,
		bonus: (e) => `+${e} bonus`,
		shield: "Shield!",
		boost: "Score x2",
		full: "+100 Flask full!",
		gameLabel: "WebLab Run, an endless runner game"
	}
}, 
// src/weblab-run/render/mascots.ts
u = "#0b0c16", d = "#1677f2", f = .15, p = .235, m = {
	x: 519,
	y: 857
}, h = (e, t, n) => e + (t - e) * n, g = (e, t, n) => [h(e[0], t[0], n), h(e[1], t[1], n)];
function _(e, t, n, r, i, a) {
	e.beginPath(), e.moveTo(t[0], t[1]), e.quadraticCurveTo(n[0], n[1], r[0], r[1]), e.lineWidth = i, e.strokeStyle = a, e.stroke();
}
var v = [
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
], y = [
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
function b(e, t, n) {
	e.save(), e.scale(f, f), e.lineCap = e.lineJoin = "round";
	let r = Math.sin(n.time * 2.6) * .012 * (1 - n.run) * (1 - n.air), i = (n.stretch + r) * h(1, .6, n.duck), a = (1 / Math.sqrt(n.stretch) - r) * h(1, 1.18, n.duck), o = 1 - n.air, s = (n.run * o * (26 + Math.abs(Math.sin(n.stride)) * 16) + n.air * 24) * (1 - n.duck) - n.dazed * 30 - n.duck * 24, c = ["footL", "footR"].map((e, t) => {
		let r = n.stride + t * Math.PI, i = (t ? 626 : 410) + Math.sin(r) * 74 * n.run * o * h(1, .7, n.duck), s = 818 - Math.max(0, Math.cos(r)) * 58 * n.run * o * h(1, .45, n.duck), c = Math.cos(r) * .35 * n.run * o;
		i += n.air * (t ? 34 : -26), s += n.air * (t ? -34 : 8) + n.air * n.rise * (t ? -10 : 22), c += n.air * (t ? -.25 : .4), i += n.dazed * (t ? 48 : -48), c += n.dazed * (t ? -.5 : .5);
		let l = [h(t ? 588 : 452, m.x, 1 - a), 0];
		return {
			name: e,
			x: i,
			y: s,
			r: c,
			hip: l
		};
	}), l = Math.sin(n.stride), p = g([237, 648], [212, 628 + l * 62], n.run), b = g([775, 640], [812, 575 - l * 74], n.run);
	b = g(b, [789 + Math.sin(n.time * 7) * 26, 284 + Math.abs(Math.sin(n.time * 7)) * 8], n.wave), p = g(p, n.rise > 0 ? [196, 486] : [170, 470 + Math.sin(n.time * 26) * 34], n.air), b = g(b, n.rise > 0 ? [806, 318] : [858, 402 - Math.sin(n.time * 26) * 34], n.air), p = g(p, [186, 712], Math.max(n.dazed, n.duck * .8)), b = g(b, [852, 712], Math.max(n.dazed, n.duck * .8));
	let x = [312, 612], S = [700, 520], C = [(p[0] + x[0]) / 2 - 20, (p[1] + x[1]) / 2 + 26], w = [b[0] + (b[1] < 480 ? 0 : -10), h(S[1], b[1], .42) + 20];
	e.rotate(n.tilt);
	let T = (t) => {
		e.save(), e.scale(a, i), e.translate(-m.x, -m.y - s), t(), e.restore();
	}, E = (n) => {
		e.save(), e.translate(-m.x, -m.y);
		for (let r of c) {
			let a = m.y + (770 - m.y - s) * i;
			_(e, [r.hip[0], a], [(r.hip[0] + r.x) / 2 + 12, (a + r.y) / 2], [r.x - 4, r.y - 12], n ? 78 : 30, n ? "#fff" : u), e.save(), e.translate(r.x, r.y), e.rotate(r.r), n ? t.rim(e, r.name, -72, -42) : t.part(e, r.name, -72, -42), e.restore();
		}
		e.restore();
	}, D = (n) => {
		for (let [r, i, a] of [[
			x,
			C,
			p
		], [
			S,
			w,
			b
		]]) n ? (_(e, r, i, a, 116, "#fff"), t.rim(e, "hand", a[0] - 54, a[1] - 54)) : (_(e, r, i, a, 68, u), _(e, r, i, a, 38, "#fdfefe"), t.part(e, "hand", a[0] - 54, a[1] - 54));
	};
	E(!0), T(() => {
		D(!0), t.rim(e, "body");
	}), E(!1), T(() => {
		D(!1), t.part(e, "body"), function(e, t, n) {
			let r = 630 - n.fill * 34, i = (e) => r + (e - 519) * n.slosh + Math.sin(e * .026 + n.time * 5) * 5 + Math.sin(e * .011 - n.time * 3) * 4;
			e.save(), e.beginPath(), v.forEach(([t, n], r) => r ? e.lineTo(t, n) : e.moveTo(t, n)), e.closePath(), e.clip(), e.beginPath(), e.moveTo(260, 780);
			for (let t = 260; t <= 780; t += 26) e.lineTo(t, i(t));
			e.lineTo(780, 780), e.fillStyle = d, e.fill(), e.fillStyle = "rgba(255,255,255,.55)";
			for (let [t, r, a] of y) {
				let o = (n.time * a + t * .013) % 1, s = t + Math.sin(n.time * 2 + t) * 5, c = h(752, i(s) + r, o);
				e.beginPath(), e.arc(s, c, r * Math.min(1, o * 6, (1 - o) * 6), 0, 7), e.fill();
			}
			e.restore(), e.save(), e.translate(517, 694), e.rotate(Math.max(-.12, Math.min(.12, n.slosh * .5))), t.part(e, "code", -65, -38 + Math.sin(n.time * 3) * 2), e.restore();
		}(e, t, n), function(e, t, n) {
			e.save(), e.translate(n.run * 14, n.face === "dizzy" ? 0 : -n.rise * 9), t.part(e, "cheekL"), t.part(e, "cheekR"), e.strokeStyle = e.fillStyle = u, e.lineWidth = 15;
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
		}(e, t, n);
	}), e.restore();
}
function x(e, t, n, r, i, a = 0) {
	e.beginPath();
	for (let i = 0; i < 10; i++) {
		let a = -Math.PI / 2 + i * Math.PI / 5, o = i % 2 ? r * .48 : r;
		e.lineTo(t + Math.cos(a) * o, n + Math.sin(a) * o);
	}
	e.closePath(), a && (e.lineJoin = "round", e.lineWidth = a * 2, e.strokeStyle = u, e.stroke()), e.fillStyle = i, e.fill();
}
function S(e, t, n, r, i, a = 1, o = 0) {
	let s = n === "green" ? 190 : 192, c = n === "green" ? [47, 125] : [54, 132];
	e.save(), e.scale(p, p), e.rotate(o + Math.sin(r) * .05 * i), e.lineCap = "round";
	let l = Math.abs(Math.sin(r)) * 9 * i;
	for (let o of [!0, !1]) {
		for (let t = 0; t < 2; t++) {
			let n = r + t * Math.PI, a = c[t] - s / 2 + 3, d = [a + Math.sin(n) * 15 * i, -7 - Math.max(0, Math.cos(n)) * 14 * i];
			_(e, [a, -34 - l], [a, -20], d, o ? 54 : 15, o ? "#fff" : u);
		}
		e.save(), e.scale(1 / Math.sqrt(a), a), o ? t.rim(e, n, -s / 2, -232 - l) : t.part(e, n, -s / 2, -232 - l), e.restore();
	}
	e.restore();
}
// src/weblab-run/render/background.ts
var C = (e) => [
	1,
	3,
	5
].map((t) => parseInt(e.slice(t, t + 2), 16)), e = (e, t, n, r, i, a, o, s) => ({
	top: C(e),
	bottom: C(t),
	cloud: C(n),
	far: C(r),
	near: C(i),
	ground: C(a),
	trace: C(o),
	night: s
}), T = [
	e("#1677f2", "#a9d6ff", "#ffffff", "#7cb9fb", "#4a9bf7", "#0d5fd0", "#3f8df0", 0),
	e("#2b46b8", "#ffb3c0", "#ffdfe4", "#8f86d6", "#5a63c4", "#1c3a9c", "#4766d0", .3),
	e("#050d24", "#17408f", "#27488c", "#12306e", "#0e2558", "#081a45", "#1f4696", 1),
	e("#5cb0ff", "#f4f8ff", "#ffffff", "#b5d8fd", "#7fbcfb", "#1677f2", "#58a3fb", 0)
], E = (e, t = 1) => `rgba(${e[0] | 0},${e[1] | 0},${e[2] | 0},${t})`, D = (e) => {
	let t = Math.sin(e * 127.1 + 11.7) * 43758.5453;
	return t - Math.floor(t);
}, O = [
	"<weblab/>",
	"git push",
	"score++",
	"npm run fun",
	"{ }",
	"while (true) run()",
	"</body>",
	"H2O",
	"01101",
	"const lab",
	"jump();",
	"#1677f2"
], 
// src/weblab-run/render/heroAnimator.ts
k = (e, t, n, r) => e + (t - e) * (1 - Math.exp(-n * r)), 
// src/weblab-run/obstacles.ts
A = {
	beaker: {
		w: 46,
		h: 50,
		from: 0,
		weight: 3,
		boxes: [[
			5,
			0,
			41,
			45
		]]
	},
	tubes: {
		w: 80,
		h: 58,
		from: 0,
		weight: 2,
		boxes: [[
			5,
			0,
			75,
			38
		], [
			12,
			38,
			68,
			53
		]]
	},
	barrel: {
		w: 54,
		h: 62,
		from: 60,
		weight: 2,
		boxes: [[
			5,
			0,
			49,
			58
		]]
	},
	monitor: {
		w: 78,
		h: 72,
		from: 100,
		weight: 2,
		boxes: [[
			20,
			0,
			58,
			18
		], [
			4,
			18,
			74,
			68
		]]
	},
	bug: {
		w: 62,
		h: 38,
		from: 180,
		weight: 2,
		crawl: 85,
		boxes: [[
			7,
			0,
			55,
			32
		]]
	},
	burner: {
		w: 44,
		h: 82,
		from: 240,
		weight: 2,
		boxes: [[
			5,
			0,
			39,
			14
		], [
			14,
			14,
			30,
			72
		]]
	},
	popup: {
		w: 92,
		h: 52,
		from: 320,
		weight: 2.4,
		duck: !0,
		boxes: [[
			6,
			5,
			86,
			46
		]]
	},
	server: {
		w: 58,
		h: 86,
		from: 420,
		weight: 2,
		boxes: [[
			4,
			0,
			54,
			83
		]]
	},
	pipette: {
		w: 40,
		h: 300,
		from: 600,
		weight: 1.6,
		duck: !0,
		boxes: [[
			14,
			4,
			26,
			60
		], [
			6,
			60,
			34,
			300
		]]
	}
}, j = Object.keys(A), 
// src/weblab-run/render/obstacleArt.ts
M = "#7ad489", N = "#6dc4fc", P = "#d93549", ee = "#ff9eb0", F = "#fdfefe", I = "#0a1130", L = "#ffd34d", R = 4.5, z = /* @__PURE__ */ new Map(), B = (e) => {
	let t = z.get(e);
	return t || z.set(e, t = new Path2D(e)), t;
}, V = (e, t, n, r, i = 4) => `M${e + i},${t}h${n - 2 * i}q${i},0 ${i},${i}v${r - 2 * i}q0,${i} ${-i},${i}h${2 * i - n}q${-i},0 ${-i},${-i}v${2 * i - r}q0,${-i} ${i},${-i}Z`;
function H(e, t, n, r = R) {
	let i = B(t);
	e.fillStyle = n, e.fill(i), r && (e.lineWidth = r, e.strokeStyle = u, e.stroke(i));
}
var U = (e, t, n, r, i) => {
	e.fillStyle = i, e.beginPath(), e.arc(t, n, Math.max(0, r), 0, 7), e.fill();
};
function W(e, t, n, r, i, a, o) {
	e.save(), e.clip(B(t)), e.fillStyle = a, e.beginPath(), e.moveTo(n, 4);
	for (let t = n; t <= r; t += 4) e.lineTo(t, i + Math.sin(t * .22 + o * 4) * 1.6);
	e.lineTo(r, 4), e.fill(), e.fillStyle = "rgba(255,255,255,.6)";
	for (let t = 0; t < 3; t++) {
		let a = (o * (.5 + t * .13) + t * .37) % 1;
		e.beginPath(), e.arc(n + (r - n) * (.25 + t * .25), -3 + (i + 5) * a, 1.8 + t % 2, 0, 7), e.fill();
	}
	e.restore();
}
var G = (e, t, n, r, i = !0) => {
	U(e, t - r, n, 2.6, u), U(e, t + r, n, 2.6, u), i && (e.lineWidth = 2.6, e.strokeStyle = u, e.beginPath(), e.moveTo(t - r - 5, n - 8), e.lineTo(t - r + 4, n - 5), e.moveTo(t + r + 5, n - 8), e.lineTo(t + r - 4, n - 5), e.stroke());
}, K = "M6,-44 L8,-4 Q8,0 13,0 H33 Q38,0 38,-4 L40,-44 Z", q = [
	14,
	32,
	50
].map((e, t) => V(e, -56 + (t === 1 ? 3 : 0), 15, 48, 7)), J = V(3, -72, 72, 54, 6), Y = "M5,-58 Q27,-65 49,-58 V-4 Q27,3 5,-4 Z", X = V(4, -50, 84, 46, 5), te = "M6,-8 Q4,-36 32,-36 Q54,-36 58,-14 Q58,-6 50,-6 H12 Q6,-6 6,-8 Z", ne = "M4,0 V-6 Q4,-12 12,-13 L16,-16 V-42 H28 V-16 L32,-13 Q40,-12 40,-6 V0 Z", Z = "M9,-1400 V-80 Q9,-70 14,-64 L17,-12 Q18,-4 20,-4 Q22,-4 23,-12 L26,-64 Q31,-70 31,-80 V-1400 Z", re = {
	beaker: {
		outline: [K, V(2, -50, 42, 9, 4)],
		draw(e, t, n) {
			let r = n.id % 3 == 0 ? ee : n.id % 3 == 1 ? M : N;
			H(e, K, F, 0), W(e, K, 6, 40, -29, r, t), e.lineWidth = R, e.stroke(B(K)), H(e, V(2, -50, 42, 9, 4), F), e.lineWidth = 2.4, e.beginPath();
			for (let t of [-34, -26]) e.moveTo(33, t), e.lineTo(38, t);
			e.stroke(), G(e, 21, -17, 6);
			for (let n = 0; n < 2; n++) {
				let i = (t * .8 + n * .5) % 1;
				e.globalAlpha = (1 - i) * .8, U(e, 16 + n * 14 + Math.sin(t * 3 + n) * 3, -54 - i * 20, 3 + i * 3, r);
			}
			e.globalAlpha = 1;
		}
	},
	tubes: {
		outline: [
			...q,
			V(2, -38, 76, 11, 3),
			V(2, -11, 76, 11, 3)
		],
		draw(e, t) {
			let n = [
				P,
				L,
				d
			];
			e.strokeStyle = u, q.forEach((r, i) => {
				H(e, r, F, 0), W(e, r, 14 + i * 18, 29 + i * 18, -44 + i * 5, n[i], t + i), e.lineWidth = 4, e.strokeStyle = u, e.stroke(B(r));
			}), H(e, V(2, -38, 76, 11, 3), "#d8e6fb"), H(e, V(2, -11, 76, 11, 3), "#d8e6fb");
		}
	},
	barrel: {
		outline: [Y],
		draw(e, t) {
			H(e, Y, "#1f6fe0"), H(e, V(3, -44, 48, 6, 2), N, 3), H(e, V(3, -18, 48, 6, 2), N, 3), H(e, "M27,-43 L39,-20 H15 Z", L, 3.4), e.fillStyle = u, e.fillRect(25.6, -35, 2.8, 8), U(e, 27, -24, 1.7, u);
			let n = t * .9 % 1;
			U(e, 44, -10 + n * 8, 3 * (1 - n * .6), M), U(e, 12, -60 - Math.abs(Math.sin(t * 3)) * 4, 3.4, M), U(e, 22, -63 - Math.abs(Math.sin(t * 3 + 1)) * 6, 2.4, M);
		}
	},
	monitor: {
		outline: [
			J,
			V(18, -9, 42, 9, 3),
			V(31, -20, 16, 16, 2)
		],
		draw(e, t) {
			H(e, V(31, -20, 16, 16, 2), "#b9c8e4"), H(e, V(18, -9, 42, 9, 3), "#d8e6fb"), H(e, J, F);
			let n = t % 1.7 < .12;
			H(e, V(10, -65, 58, 40, 3), n ? P : I, 3), e.fillStyle = n ? F : N, e.font = "800 21px \"Inter Tight Variable\",\"Inter Tight\",system-ui,sans-serif", e.textAlign = "center", e.fillText("404", 39 + (n ? 2 : 0), -41), e.fillStyle = P;
			let r = Math.floor(t * 5) % 5;
			for (let t = 0; t < r; t++) e.fillRect(19 + t * 9, -34, 6, 3);
		}
	},
	bug: {
		outline: [te, "M8,-20 a9,9 0 1,0 0.1,0 Z"],
		draw(e, t) {
			e.lineWidth = 3.6, e.strokeStyle = u, e.beginPath();
			for (let n = 0; n < 3; n++) {
				let r = Math.sin(t * 22 + n * 2.1) * 4;
				e.moveTo(18 + n * 13, -8), e.lineTo(14 + n * 13 + r, -1);
			}
			e.moveTo(7, -21), e.quadraticCurveTo(2, -32, -3 + Math.sin(t * 9) * 2, -31), e.moveTo(12, -23), e.quadraticCurveTo(10, -34, 6 + Math.sin(t * 9 + 1) * 2, -38), e.stroke(), H(e, te, P), e.lineWidth = 3, e.beginPath(), e.moveTo(22, -34), e.quadraticCurveTo(30, -20, 26, -7), e.stroke(), U(e, 36, -27, 3.6, u), U(e, 46, -17, 3.6, u), U(e, 34, -14, 3, u), H(e, "M8,-20 a9,9 0 1,0 0.1,0 Z", "#22284a", 3), U(e, 5, -13, 3, F), U(e, 12, -13, 3, F), U(e, 4, -12.5, 1.4, u), U(e, 11, -12.5, 1.4, u);
		}
	},
	burner: {
		outline: [ne, "M22,-80 Q34,-58 29,-43 H15 Q10,-58 22,-80 Z"],
		draw(e, t) {
			let n = Math.sin(t * 19) * 3 + Math.sin(t * 31) * 2, r = (t, r, i, a) => {
				e.beginPath(), e.moveTo(22 + n * .6, -42 - r - n), e.quadraticCurveTo(22 + t + 2, -42 - r * .45, 22 + t * .62, -42), e.lineTo(22 - t * .62, -42), e.quadraticCurveTo(22 - t - 2, -42 - r * .45, 22 + n * .6, -42 - r - n), e.closePath(), a && (e.lineWidth = a, e.strokeStyle = u, e.stroke()), e.fillStyle = i, e.fill();
			};
			r(12, 34, d, R * 1.6), r(7, 20, N, 0), r(3.5, 10, F, 0), H(e, ne, "#b9c8e4"), H(e, V(13, -44, 18, 6, 2), "#d8e6fb", 3.4), U(e, 22, -26, 3, u), G(e, 22, -5, 6, !1);
		}
	},
	server: {
		outline: [V(2, -86, 54, 86, 5)],
		draw(e, t, n) {
			H(e, V(2, -86, 54, 86, 5), "#22315f");
			for (let r = 0; r < 4; r++) {
				let i = -80 + r * 19.5;
				H(e, V(8, i, 42, 14, 2.5), r === 1 ? N : "#d8e6fb", 3);
				let a = Math.sin(t * (6 + r * 2) + n.id + r * 2) > -.2;
				U(e, 15, i + 7, 2.6, a ? "#21b34b" : "#22315f"), U(e, 23, i + 7, 2.6, r === 2 && Math.sin(t * 9) > 0 ? P : "#8aa0cc"), e.fillStyle = u, e.fillRect(31, i + 4.5, 14, 1.8), e.fillRect(31, i + 8.2, 14, 1.8);
			}
		}
	},
	popup: {
		outline: [X],
		draw(e, t) {
			for (let [n, r] of [[6, -1], [86, 1]]) e.save(), e.translate(n, -34), e.scale(r, 1), e.rotate(Math.sin(t * 15) * .5 - .2), H(e, "M-2,4 Q8,-16 24,-13 Q23,-5 17,-3 Q18,4 11,5 Q8,11 -2,9 Z", F, 3.4), e.restore();
			H(e, X, F), H(e, "M4,-37 V-45 Q4,-50 9,-50 H83 Q88,-50 88,-45 V-37 Z", P);
			for (let t = 0; t < 3; t++) U(e, 13 + t * 8, -43.5, 2.3, F);
			e.fillStyle = u, e.font = "800 14px \"Inter Tight Variable\",\"Inter Tight\",system-ui,sans-serif", e.textAlign = "center", e.fillText("ERROR", 46, -22), e.fillStyle = "#b9c8e4", e.fillRect(18, -16, 56, 3.4), e.fillStyle = d, e.fillRect(18, -16, 56 * (t * .4 % 1), 3.4);
		}
	},
	pipette: {
		outline: [Z, V(4, -100, 32, 12, 3)],
		draw(e, t) {
			H(e, Z, F, 0), W(e, Z, 8, 32, -52, M, t), e.lineWidth = R, e.strokeStyle = u, e.stroke(B(Z)), H(e, V(4, -1400, 32, 1312, 3), N), H(e, V(4, -100, 32, 12, 3), d), e.lineWidth = 2.6, e.beginPath();
			for (let t = -112; t > -700; t -= 14) e.moveTo(25, t), e.lineTo(34, t);
			e.stroke();
			let n = t * .9 % 1;
			U(e, 20, n * n * 46, 3.6 * Math.min(1, n * 5) * (n > .9 ? 0 : 1), M);
		}
	}
};
function ie(e, t, n) {
	let r = re[t.kind];
	e.save(), e.translate(t.x, n - t.y), e.scale(t.size, t.size), e.lineJoin = e.lineCap = "round", A[t.kind].duck || (e.fillStyle = "rgba(5,13,36,.18)", e.beginPath(), e.ellipse(A[t.kind].w / 2, 3, A[t.kind].w * .56, 4, 0, 0, 7), e.fill()), e.strokeStyle = "#fff", e.lineWidth = 12.5;
	for (let t of r.outline) e.stroke(B(t));
	e.strokeStyle = u, r.draw(e, t.phase, t), e.restore();
}
function ae(e, t, n, r) {
	e.save(), e.translate(t, n + Math.sin(r * 4) * 3), e.scale(1 + Math.sin(r * 5) * .05, 1 - Math.sin(r * 5) * .05), e.lineJoin = "round";
	let i = "M0,-14 Q10,-1 10,4 A10,10 0 0,1 -10,4 Q-10,-1 0,-14 Z";
	e.lineWidth = 10, e.strokeStyle = "#fff", e.stroke(B(i)), H(e, i, d, 3.6), e.fillStyle = "rgba(255,255,255,.85)", e.beginPath(), e.ellipse(-3.6, 3, 2, 3.6, .4, 0, 7), e.fill(), e.restore();
}
// src/weblab-run/render/particles.ts
var oe = 130, 
// src/weblab-run/render/renderer.ts
se = 64, ce = [
	"#1677f2",
	"#6dc4fc",
	"#ffffff",
	"#7ad489",
	"#ff9eb0",
	"#ffd34d"
], Q = {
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
// src/weblab-run/assets/mascots.webp?inline
le = "data:image/webp;base64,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", 
// src/weblab-run/render/sprites.ts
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
	e.src = le, await e.decode();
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
		let n = Q[e], i = de((n.w + 56) * .5, (n.h + 56) * .5), a = i.getContext("2d");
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
		part(e, t, n = Q[t].ox, r = Q[t].oy, a = 1) {
			let o = Q[t], s = i.k;
			e.drawImage(i.c, o.x * s, o.y * s, o.w * s, o.h * s, n, r, o.w * a, o.h * a);
		},
		rim(e, t, n = Q[t].ox, i = Q[t].oy) {
			let a = Q[t];
			e.drawImage(r.get(t), n - 28, i - 28, a.w + 56, a.h + 56);
		}
	};
}
// src/weblab-run/style.css?inline
var nt = ":host{contain:layout paint style;width:100%;height:100%;display:block;position:relative}*{box-sizing:border-box;margin:0}[hidden]{display:none!important}.game{--ink:#0b1533;--line:#0b0c16;--accent:#1677f2;--sky:#6dc4fc;background:var(--accent);color:var(--ink);-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;outline:none;font:500 16px/1.4 Inter Tight Variable,Inter Tight,Segoe UI,system-ui,sans-serif;position:absolute;inset:0;overflow:hidden;container:game/size}canvas{opacity:0;width:100%;height:100%;transition:opacity .35s;display:block;position:absolute;inset:0}.loaded canvas{opacity:1}.playing canvas{touch-action:none}button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;background:0 0;border:0}:focus-visible{outline-offset:2px;box-shadow:0 0 0 7px var(--line);outline:3px solid #fff}.btn{border:3px solid var(--line);min-height:48px;box-shadow:0 5px 0 var(--line);background:#fff;padding:10px 22px;font-weight:700;line-height:1.1;transition:transform .12s,box-shadow .12s,background-color .15s,color .15s}.btn:hover{box-shadow:0 7px 0 var(--line);background:#e4f0ff;transform:translateY(-2px)}.btn:active{box-shadow:0 0 0 var(--line);transform:translateY(5px)}.main{color:var(--line);background:#ffd34d;justify-content:center;align-items:center;gap:12px;min-height:60px;padding:12px 34px;font-size:22px;font-weight:800;display:inline-flex}.main:hover{background:#ffe07e}.main svg{width:20px;height:20px;transition:transform .2s}.main:hover svg{transform:translate(4px)}.icon{width:46px;height:46px;min-height:0;box-shadow:0 3px 0 var(--line);flex:none;place-items:center;padding:0;display:grid}.icon:hover{box-shadow:0 5px 0 var(--line)}.icon:active{box-shadow:none;transform:translateY(3px)}.icon svg{width:22px;height:22px}.bar{pointer-events:none;z-index:3;align-items:flex-start;gap:10px;padding:14px;display:flex;position:absolute;inset:0 0 auto}.bar>button,.bar>.lang{pointer-events:auto}.lang{border:3px solid var(--line);box-shadow:0 3px 0 var(--line);background:#fff;display:flex}.lang button{min-width:42px;height:40px;font-size:14px;font-weight:700}.lang button:hover{background:#e4f0ff}.lang [aria-pressed=true]{background:var(--ink);color:#fff}.score{text-align:right;color:#fff;font-variant-numeric:tabular-nums;margin-left:auto;font-weight:800}.outlined{paint-order:stroke fill;-webkit-text-stroke:6px var(--line);stroke-linejoin:round}.points{transform-origin:100% 40%;letter-spacing:-.01em;font-size:40px;line-height:1}.points.pop{animation:.45s pop}.points.gold{color:#ffd34d}.hi{-webkit-text-stroke-width:4px;margin-top:6px;font-size:16px}.meter{justify-content:flex-end;align-items:center;gap:8px;margin-top:8px;display:flex}.tube{border:3px solid var(--line);background:#fff;border-radius:9px;width:104px;height:16px;overflow:hidden}.tube i{background:var(--accent);transform-origin:0 0;width:100%;height:100%;transition:transform .25s;display:block;transform:scaleX(0)}.dropIcon{width:17px;height:20px;margin-right:-3px}.boost{-webkit-text-stroke-width:4px;color:var(--sky);font-size:17px}.toast{color:#fff;text-align:center;pointer-events:none;white-space:nowrap;opacity:0;z-index:2;-webkit-text-stroke-width:9px;font-size:clamp(34px,9cqmin,64px);font-weight:800;line-height:1.05;position:absolute;top:22%;left:50%;translate:-50%}.toast small{-webkit-text-stroke-width:5px;color:#ffd34d;font-size:.45em;display:block}.toast.show{animation:1.6s both toast}.count{color:#fff;pointer-events:none;-webkit-text-stroke-width:14px;z-index:2;place-items:center;font-size:120px;font-weight:800;display:grid;position:absolute;inset:0}.count span{animation:.5s pop}.duckBtn{z-index:3;opacity:.92;touch-action:none;place-items:center;width:84px;height:84px;display:none;position:absolute;bottom:16px;left:16px}.duckBtn svg{width:38px;height:38px}.duckBtn.held{box-shadow:0 0 0 var(--line);background:var(--sky);transform:translateY(5px)}.touch.playing .duckBtn{display:grid}.screen{z-index:2;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .28s,visibility 0s .28s;display:flex;position:absolute;inset:0}.screen.on{opacity:1;visibility:visible;transition:opacity .28s}.screen.on>*{pointer-events:auto}.start{align-items:center;padding:70px 6cqw 19cqh}.start>div{width:46cqw;max-width:560px;transition:transform .35s cubic-bezier(.2,.8,.2,1);transform:translate(-60px)}.start.on>div{transform:none}h1{letter-spacing:-.035em;color:#fff;-webkit-text-stroke-width:clamp(9px, 1.7cqw, 18px);filter:drop-shadow(0 6px 0 var(--line));font-size:clamp(46px,11.5cqw,128px);font-weight:800;line-height:.88}h1 span{display:block}h1 em{color:var(--sky);font-style:normal}.tag{color:#fff;text-shadow:0 1px 6px #050d248c;max-width:22em;margin:22px 0 20px;font-size:clamp(16px,2.1cqw,20px);font-weight:600}.go{flex-wrap:wrap;align-items:center;gap:20px;display:flex}.bestline{color:#fff;font-variant-numeric:tabular-nums;-webkit-text-stroke-width:5px;font-size:20px;font-weight:800}.keys{color:#fff;text-shadow:0 1px 6px #050d2499;flex-wrap:wrap;gap:8px 18px;margin-top:24px;padding:0;font-size:15px;font-weight:600;list-style:none;display:flex}.keys li{align-items:center;gap:6px;display:flex}kbd{font:inherit;text-align:center;min-width:28px;color:var(--ink);text-shadow:none;border:2px solid var(--line);box-shadow:0 2px 0 var(--line);background:#fff;padding:3px 7px;font-size:13px;font-weight:700}.game .forTouch,.touch .forKeys{display:none}.touch .forTouch{display:flex}.shade{background:#050d2480;justify-content:center;align-items:center}.card{border:4px solid var(--line);box-shadow:0 9px 0 var(--line);text-align:center;background:#fff;width:min(390px,100cqw - 32px);max-height:calc(100cqh - 24px);padding:26px 30px 30px;transition:transform .38s cubic-bezier(.2,1.35,.4,1);overflow:auto;transform:translateY(40px)scale(.94)}.on>.card{transform:none}.card h2{letter-spacing:-.025em;font-size:34px;font-weight:800;line-height:1.05}.actions{gap:14px;margin-top:22px;display:grid}.pair{gap:12px;display:flex}.pair>*{flex:1}.final{letter-spacing:-.03em;font-variant-numeric:tabular-nums;color:var(--accent);margin-top:10px;font-size:76px;font-weight:800;line-height:1}.isRecord .final{animation:1s 2 glow}.sub{color:#5a6480;font-weight:600}.sub b{color:var(--ink);font-variant-numeric:tabular-nums}.badge{border:3px solid var(--line);background:#ffd34d;margin-top:12px;padding:6px 14px;font-weight:800;animation:.6s pop;display:inline-block}.over{background:linear-gradient(#050d241f,#050d2480)}.sr{clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}@keyframes pop{0%{transform:scale(.6)}45%{transform:scale(1.28)}to{transform:scale(1)}}@keyframes glow{50%{transform:scale(1.12)}}@keyframes toast{0%{opacity:0;transform:scale(.5)}14%{opacity:1;transform:scale(1.12)}24%,74%{opacity:1;transform:scale(1)}to{opacity:0;transform:translateY(-24px)}}@container game (aspect-ratio<1.05){.start{padding:0}.start>div{text-align:center;width:auto;max-width:none;position:absolute;inset:0;transform:none}h1{font-size:clamp(44px,min(19cqw,12cqh),120px);position:absolute;inset:74px 0 auto}.tag{display:none}.go{flex-direction:column;gap:clamp(10px,2.4cqh,18px);position:absolute;inset:72cqh 16px auto}.go .main{min-width:min(280px,80cqw)}.keys{justify-content:center;margin:0;position:absolute;inset:auto 12px max(14px,4cqh)}.points{font-size:36px}.toast{top:26%}.duckBtn{width:104px;height:92px;bottom:7cqh}}@container game (aspect-ratio<1.05) and (height<520px){h1{font-size:min(15cqw,11cqh);top:62px}h1 span{display:inline}.go{flex-direction:row;justify-content:center;top:71cqh}.go .main{min-width:0}}@container game (aspect-ratio>=1.05) and (height<460px){.bar{padding:10px}.start{padding:60px 4cqw 21cqh}h1{white-space:nowrap;font-size:min(8.4cqw,22cqh)}h1 span{display:inline}.tag{margin:12px 0;font-size:15px;line-height:1.25}.keys{gap:6px 12px;margin-top:14px;font-size:14px}.main{min-height:50px;padding:8px 26px;font-size:19px}.points{font-size:32px}.hi{font-size:14px}.card{width:min(520px,100cqw - 24px);padding:14px 22px 20px}.card h2{font-size:26px}.final{margin-top:2px;font-size:50px}.badge{margin-top:4px;padding:3px 12px}.actions{gap:12px;margin-top:12px}.duckBtn{width:116px;height:56px;bottom:12px;left:12px}}@container game (aspect-ratio>=1.05) and (height<380px){.tag{display:none}.go{margin-top:16px}.keys{margin-top:12px}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition-duration:.01ms!important}.points.pop,.isRecord .final{animation:none}}", 
// src/weblab-run/ui.ts
t = (e, t = !1) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="${t ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`, $ = {
	play: t("<path d=\"M7 4l13 8-13 8z\"/>", !0),
	pause: t("<path d=\"M8 5v14M16 5v14\" stroke-width=\"5\"/>"),
	back: t("<path d=\"M19 12H5M11 5l-7 7 7 7\"/>"),
	down: t("<path d=\"M12 4v13M5 11l7 7 7-7\"/>"),
	sound: t("<path d=\"M4 9.5v5h4l5 4.5V5L8 9.5z\"/><path d=\"M16.5 9a4.5 4.5 0 010 6M19 6.5a8 8 0 010 11\"/>"),
	mute: t("<path d=\"M4 9.5v5h4l5 4.5V5L8 9.5z\"/><path d=\"M17 9.5l5 5M22 9.5l-5 5\"/>")
}, it = `
<div class="game" tabindex="-1" role="application">
  <canvas aria-hidden="true"></canvas>
  <div class="bar">
    <button class="btn icon" data-id="exit" data-label="games">${$.back}</button>
    <button class="btn icon" data-id="sound"></button>
    <button class="btn icon" data-id="pause" data-label="pause" hidden>${$.pause}</button>
    <div class="lang" data-id="lang"><button data-lang="sq" lang="sq">SQ</button><button data-lang="en" lang="en">EN</button></div>
    <div class="score" data-id="hud" hidden>
      <div class="points outlined" data-id="points">0</div>
      <div class="hi outlined" data-id="hiLine"><span data-text="best"></span> <span data-id="hi">0</span></div>
      <div class="meter"><span class="boost outlined" data-id="boost" hidden>x2</span><svg class="dropIcon" viewBox="0 0 20 24" aria-hidden="true"><path d="M10 2q7.500 9 7.500 13a7.500 7.500 0 01-15 0q0-4 7.500-13z" fill="#1677f2" stroke="#0b0c16" stroke-width="3" stroke-linejoin="round"/></svg><div class="tube"><i data-id="tube"></i></div></div>
    </div>
  </div>
  <div class="toast outlined" data-id="toast"></div>
  <div class="count outlined" data-id="count" hidden></div>
  <button class="btn duckBtn" data-id="duck" data-label="duck">${$.down}</button>

  <section class="screen start" data-id="start"><div>
    <h1 class="outlined" aria-label="WebLab Run"><span>Web<em>Lab</em></span> <span>Run</span></h1>
    <p class="tag" data-text="tagline"></p>
    <div class="go">
      <button class="btn main" data-id="play"><span data-text="play"></span>${$.play}</button>
      <p class="bestline outlined" data-id="startBest" hidden><span data-text="best"></span> <span data-id="startBestValue"></span></p>
    </div>
    <ul class="keys">
      <li class="forKeys"><kbd>Space</kbd><kbd>↑</kbd> <span data-text="jump"></span></li>
      <li class="forKeys"><kbd>↓</kbd> <span data-text="duck"></span></li>
      <li class="forKeys"><kbd>P</kbd> <span data-text="pause"></span></li>
      <li class="forTouch"><kbd data-text="tap"></kbd> <span data-text="jump"></span></li>
      <li class="forTouch"><kbd>↓</kbd> <span data-text="duck"></span></li>
    </ul>
  </div></section>

  <section class="screen shade" data-id="paused"><div class="card" role="dialog" data-label="paused">
    <h2 data-text="paused"></h2>
    <div class="actions">
      <button class="btn main" data-id="resume"><span data-text="resume"></span>${$.play}</button>
      <div class="pair"><button class="btn" data-id="restart" data-text="restart"></button><button class="btn" data-id="exit2" data-text="games"></button></div>
    </div>
  </div></section>

  <section class="screen shade over" data-id="over"><div class="card" role="dialog" data-label="over">
    <h2 data-text="over"></h2>
    <p class="badge" data-id="badge" data-text="record" hidden></p>
    <p class="final" data-id="final">0</p>
    <p class="sub"><span data-text="best"></span> <b data-id="finalBest">0</b></p>
    <div class="actions">
      <button class="btn main" data-id="again"><span data-text="again"></span>${$.play}</button>
      <div class="pair"><button class="btn" data-id="share" data-text="share"></button><button class="btn" data-id="exit3" data-text="games"></button></div>
    </div>
  </div></section>
  <p class="sr" role="status" data-id="live"></p>
</div>`;
// src/weblab-run/world.ts
function at(e, t = Math.random) {
	let n = {
		x: 0,
		y: 0,
		vy: 0,
		grounded: !0,
		ducking: !1
	}, l = {
		width: e,
		time: 0,
		distance: 0,
		speed: o.start,
		points: 0,
		best: 0,
		hero: n,
		dead: !1,
		shield: !1,
		boost: 0,
		safe: 0,
		drops: 0,
		obstacles: [],
		dropItems: [],
		buddy: null,
		events: [],
		get score() {
			return Math.floor(l.points);
		},
		resize: S,
		reset: C,
		step: function(e) {
			if (l.dead) return;
			l.time += e;
			let a = Math.min(1, Math.max(.76, l.width / 860));
			l.speed = (o.start + (o.max - o.start) * (1 - Math.exp(-l.time / o.ramp))) * a, l.distance += l.speed * e, l.safe = Math.max(0, l.safe - e), function(e) {
				if (f = Math.max(0, f - e), n.grounded && f > 0 && (f = 0, n.vy = r.jumpSpeed, n.grounded = !1, l.events.push({ type: "jump" })), !n.grounded) {
					!u && n.vy > r.shortHopSpeed && (n.vy = r.shortHopSpeed);
					let t = r.gravity + (d ? r.diveGravity : 0);
					n.y += n.vy * e - .5 * t * e * e, n.vy -= t * e, n.y <= 0 && (n.y = n.vy = 0, n.grounded = !0, l.events.push({ type: "land" }));
				}
				n.ducking = d && n.grounded;
			}(e), function(e) {
				let t = l.speed * e;
				for (let n of l.obstacles) {
					let r = A[n.kind];
					n.x -= t + (r.crawl ?? 0) * e, n.phase += e, n.kind === "pipette" && (n.y = n.baseY + Math.sin(n.phase * 2.6) * 7), n.kind === "popup" && (n.y = n.baseY + Math.sin(n.phase * 4) * 3), r.duck && !y && n.x < l.width * .9 && (y = !0, l.events.push({ type: "duckAhead" }));
				}
				for (let n of l.dropItems) n.x -= t, n.phase += e;
				l.obstacles.length && l.obstacles[0].x < -160 && l.obstacles.shift(), l.dropItems.length && l.dropItems[0].x < -40 && l.dropItems.shift(), l.buddy && (l.buddy.x -= t, l.buddy.phase += e, l.buddy.x < -80 && (l.buddy = null));
			}(e), function(e) {
				if (m -= e, (p -= l.speed * e) > 0) return;
				let n = function() {
					let e = j.filter((e) => A[e].from <= l.points && (g[0] !== e || g[1] !== e)), n = t() * e.reduce((e, t) => e + A[t].weight, 0);
					for (let t of e) if ((n -= A[t].weight) <= 0) return t;
					return e[0];
				}();
				g = [n, ...g.slice(0, 1)];
				let r = A[n], a = l.width + 60, o = r.duck ? 1 : x(.88, 1.08);
				w(n, a, o);
				let s = r.w * o;
				if (n === "beaker" && l.points > 80 && t() < .55) {
					let e = l.speed > 520 && t() < .4 ? 2 : 1;
					for (let t = 0; t < e; t++) {
						let e = x(.8, 1.05);
						w("beaker", a + s + 3, e), s += r.w * e + 3;
					}
				}
				let c = 1 - Math.exp(-l.time / 90), u = l.speed * (i * .76 + .36) * x(1, 1.95 - .6 * c), d = r.crawl ? r.crawl / l.speed * l.width : 0;
				if (d) for (let e of l.obstacles) e.id === b && (e.x += d);
				if (p = s + u + d, m <= 0 && !l.buddy) {
					m = x(17, 25), h = h === "blue" ? "green" : "blue";
					let e = l.speed * .5;
					l.buddy = {
						kind: h,
						x: a + s + d + (u + e) / 2,
						y: 108,
						phase: 0
					}, p += e;
				} else if (t() < .5) {
					if (r.duck || t() < .4) {
						let e = a + s + d + u / 2;
						for (let t = -1; t <= 1; t++) l.dropItems.push({
							x: e + t * 38,
							y: 34,
							phase: t * .4
						});
					} else if (!r.crawl) {
						let e = a + s / 2;
						for (let t = -1; t <= 1; t++) l.dropItems.push({
							x: e + t * 44,
							y: 152 - Math.abs(t) * 16,
							phase: t * .4
						});
					}
				}
			}(e), function() {
				for (let e = l.dropItems.length - 1; e >= 0; e--) {
					let t = l.dropItems[e];
					E(t.x, t.y, 15) && (l.dropItems.splice(e, 1), l.points += s.drop, l.drops++, l.events.push({
						type: "drop",
						x: t.x,
						y: t.y
					}), l.drops >= 12 && (l.drops = 0, l.points += s.flaskFull, l.events.push({ type: "full" })));
				}
				let e = l.buddy;
				if (e && E(e.x, e.y, 30)) {
					let t = e.kind === "green" ? l.shield : l.boost > 0;
					t && (l.points += s.buddyTwice), e.kind === "green" ? l.shield = !0 : l.boost = 8, l.events.push({
						type: "buddy",
						kind: e.kind,
						again: t,
						x: e.x,
						y: e.y
					}), l.buddy = null;
				}
			}(), function(e) {
				l.points += s.perSecond * (l.speed / o.start) * (l.boost > 0 ? 2 : 1) * e, l.boost > 0 && (l.boost -= e) <= 0 && (l.boost = 0, l.events.push({ type: "boostEnd" })), l.points >= _ && (l.events.push({
					type: "milestone",
					score: _,
					bonus: s.milestoneBonus
				}), l.points += s.milestoneBonus, _ += s.milestone), !v && l.best > 0 && l.points > l.best && (v = !0, l.events.push({ type: "record" }));
			}(e), function() {
				if (!(l.safe > 0)) {
					for (let e of l.obstacles) if (!(e.broken || e.x > n.x + 60)) for (let t of A[e.kind].boxes) {
						let r = e.x + t[0] * e.size, i = e.x + t[2] * e.size, a = e.y + t[1] * e.size, o = e.y + t[3] * e.size;
						for (let t of T()) {
							if (n.x + t[0] >= i || n.x + t[2] <= r || n.y + t[1] >= o || n.y + t[3] <= a) continue;
							let s = {
								x: Math.max(r, n.x),
								y: Math.min(o, n.y + 60)
							};
							l.shield ? (l.shield = !1, l.safe = c, e.broken = !0, l.events.push({
								type: "shieldUsed",
								...s
							})) : (l.dead = !0, l.events.push({
								type: "hit",
								...s
							}));
							return;
						}
					}
				}
			}();
		},
		pressJump(e) {
			u = e, e && (f = r.jumpBuffer);
		},
		pressDuck(e) {
			d = e;
		}
	}, u = !1, d = !1, f = 0, p = 0, m = 0, h = "blue", g = [], _ = s.milestone, v = !1, y = !1, b = 0, x = (e, n) => e + (n - e) * t();
	function S(e) {
		l.width = e;
		let t = n.x;
		n.x = Math.max(112, Math.min(e * .2, 200));
		let r = t ? n.x - t : 0;
		for (let e of l.obstacles) e.x += r;
		for (let e of l.dropItems) e.x += r;
		l.buddy && (l.buddy.x += r);
	}
	function C(e) {
		Object.assign(n, {
			y: 0,
			vy: 0,
			grounded: !0,
			ducking: !1
		}), Object.assign(l, {
			time: 0,
			distance: 0,
			speed: o.start,
			points: 0,
			best: e,
			dead: !1,
			shield: !1,
			boost: 0,
			safe: 0,
			drops: 0,
			buddy: null
		}), l.obstacles.length = l.dropItems.length = l.events.length = 0, u = d = v = y = !1, f = 0, p = 260, m = x(13, 18), h = "blue", g = [], _ = s.milestone;
	}
	function w(e, n, r) {
		let i = e === "popup" ? 58 : e === "pipette" ? 62 : 0;
		l.obstacles.push({
			id: ++b,
			kind: e,
			x: n,
			y: i,
			baseY: i,
			size: r,
			phase: t() * 6,
			broken: !1
		});
	}
	let T = () => n.ducking ? a.duck : a.stand;
	function E(e, t, r) {
		let i = (n.ducking ? 46 : 96) + n.y;
		return Math.abs(e - n.x) < 27 + r && t > n.y - r && t < i + r;
	}
	return S(e), C(0), l;
}
// src/weblab-run/index.ts
var ot = 1 / 120, st = .5, ct = 1.05, n = (e, t = {}) => {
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
	})("weblab-run"), r = (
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
		jump: () => e.tones([{
			type: "triangle",
			from: 300,
			to: 720,
			length: .16,
			volume: .24
		}, {
			from: 620,
			to: 1180,
			at: .02,
			length: .12,
			volume: .07
		}]),
		land: () => {
			e.noise(.09, 700, .16), e.tones([{
				from: 150,
				to: 75,
				length: .09,
				volume: .24
			}]);
		},
		drop: (t) => {
			let n = 620 * 2 ** (t % 12 / 12);
			e.tones([{
				from: n,
				to: n * 1.5,
				length: .11,
				volume: .2
			}, {
				from: n * 2,
				at: .04,
				length: .12,
				volume: .07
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
		milestone: () => e.tones([
			659,
			880,
			1319
		].map((e, t) => ({
			type: "triangle",
			from: e,
			at: t * .09,
			length: .26,
			volume: .2
		}))),
		hit: () => {
			e.noise(.35, 1800, .4), e.tones([{
				type: "sawtooth",
				from: 340,
				to: 60,
				length: .4,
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
	}))(r), a = at(900), o = matchMedia("(prefers-reduced-motion: reduce)").matches, s = document.createElement("div");
	s.style.cssText = "display:block;position:relative;width:100%;height:100%", e.append(s);
	let c = "ready", d = t.locale ?? (/^en/i.test(document.documentElement.lang) ? "en" : "sq"), m = n.getNumber("best"), h = m, g = n.get("muted") === "1", _ = null, v = !1, y = !1, C = !1, A = !0, j = 0, M = 0, N = 0, P = function(e, t) {
		let n = e.attachShadow({ mode: "open" });
		n.innerHTML = `<style>${nt}</style>${it}`;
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
			r("sound").innerHTML = s ? $.mute : $.sound, r("sound").setAttribute("aria-label", s ? o.soundOn : o.soundOff), r("sound").title = s ? o.soundOn : o.soundOff;
		}
		let f = (e, t) => {
			e.classList.remove(t), e.offsetWidth, e.classList.add(t);
		}, p = {
			game: i,
			canvas: a,
			duckButton: r("duck"),
			get touch() {
				return i.classList.contains("touch");
			},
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
			setBest(e) {
				r("hi").textContent = r("startBestValue").textContent = String(e), r("startBest").hidden = r("hiLine").hidden = e === 0;
			},
			setScore(e) {
				e !== c && (c = e, r("points").textContent = String(e));
			},
			setDrops: (e) => {
				r("tube").style.transform = `scaleX(${e})`;
			},
			setBoost: (e) => {
				r("boost").hidden = !e;
			},
			popScore: () => f(r("points"), "pop"),
			goldScore: (e) => r("points").classList.toggle("gold", e),
			toast(e, t = "") {
				let n = r("toast");
				n.textContent = e, t && n.append(Object.assign(document.createElement("small"), { textContent: t })), f(n, "show");
			},
			clearToast: () => r("toast").classList.remove("show"),
			count(e) {
				r("count").hidden = e === 0, e && r("count").replaceChildren(Object.assign(document.createElement("span"), { textContent: String(e) }));
			},
			gameOver(e, t, n) {
				r("over").classList.toggle("isRecord", n), r("badge").hidden = !n, r("finalBest").textContent = String(t), r("share").textContent = o.share, r("live").textContent = `${o.over}. ${o.score}: ${e}. ${n ? o.record : `${o.best}: ${t}`}`, p.show("over");
				let i = performance.now(), a = (t) => {
					let n = Math.min(1, Math.max(0, (t - i) / 650));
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
	}(s, {
		canExit: !!(t.onExit || t.gamesUrl),
		languageSwitch: t.languageSwitch ?? !1,
		onLocale(e) {
			d = e, ee();
		},
		onAction(e) {
			if (e === "sound") return Z.setMuted(y ? !g : !1);
			F(), i.button(), e === "exit" ? (B(), t.onExit ? t.onExit() : t.gamesUrl && location.assign(t.gamesUrl)) : e === "pause" ? R() : e === "resume" ? z() : e === "share" ? V() : e === "again" ? performance.now() - N > 250 && L() : L();
		}
	});
	function ee() {
		let e = l[d];
		P.setTexts(e, d), _?.setLabels(e);
	}
	function F() {
		y = !0, r.unlock(), P.setMuted(g);
	}
	function I(e) {
		e !== c && (c = e, t.onStateChange?.(e));
	}
	function L() {
		if (v) return;
		if (!_) {
			C = !0;
			return;
		}
		let e = c !== "ready";
		B(), h = m, G.reset(), a.reset(m), _.reset(e), j = M = 0, P.count(0), P.clearToast(), P.goldScore(!1), P.setScore(0), P.setDrops(0), P.setBoost(!1), P.show(null), P.focus(null), I("playing"), W();
	}
	function R() {
		if (c !== "playing" || a.dead) return;
		let e = document.activeElement === s;
		G.reset(), j = 0, P.count(0), B(), I("paused"), P.show("paused"), e && P.focus("resume"), W(), r.suspend();
	}
	function z() {
		c === "paused" && (r.unlock(), P.show(null), P.focus(null), j = 3, P.count(3), I("playing"), W());
	}
	function B() {
		c === "ready" || a.score <= m || (m = a.score, n.set("best", String(m)), P.setBest(m));
	}
	async function V() {
		let e = l[d].shareText(a.score), n = t.shareUrl ?? location.href.split("#")[0];
		try {
			navigator.share && matchMedia("(pointer: coarse)").matches ? await navigator.share({
				title: "WebLab Run",
				text: e,
				url: n
			}) : (await navigator.clipboard.writeText(`${e} ${n}`), P.shared());
		} catch {}
	}
	function H(e) {
		let t = l[d];
		switch (_.onEvent(e), e.type) {
			case "jump": return i.jump();
			case "land": return i.land();
			case "drop": return i.drop(a.drops), P.setDrops((a.drops || 12) / 12);
			case "full": return i.bonus(), P.popScore(), P.setDrops(0);
			case "buddy": return i.bonus(), P.setBoost(a.boost > 0);
			case "boostEnd": return P.setBoost(!1);
			case "shieldUsed": return i.shield();
			case "milestone": return i.milestone(), P.popScore(), P.toast(String(e.score), t.bonus(e.bonus));
			case "record": return P.goldScore(!0), P.popScore(), P.toast(t.recordLive);
			case "duckAhead":
				h < 500 && P.toast(`↓ ${t.duckHint}`);
				return;
			case "hit": i.hit(), P.clearToast(), P.setBoost(!1), G.reset(), M = ct;
		}
	}
	let U = (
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
		if (_) {
			if (c === "playing" && j > 0) {
				let t = Math.ceil(j);
				j = Math.max(0, j - e / st);
				let n = Math.ceil(j);
				n !== t && P.count(n), _.draw();
			} else {
				if (c === "playing" && !a.dead) {
					let t = Math.max(1, Math.ceil(e / ot - 1e-6));
					for (let n = 0; n < t && !a.dead; n++) a.step(e / t);
					for (let e of a.events) H(e);
					a.events.length = 0, P.setScore(a.score);
				}
				_.step(e, c !== "ready"), _.draw(), M > 0 && (M -= e) <= 0 && function() {
					let e = a.score, n = e > h;
					B(), n && (_.celebrate(), i.record()), N = performance.now(), I("over"), P.gameOver(e, m, n), P.focus("again"), t.onGameOver?.({
						score: e,
						best: m,
						isRecord: n
					});
				}();
			}
		}
	});
	function W() {
		U.set(!v && _ !== null && A && !document.hidden && c !== "paused");
	}
	let G = function(e, t, n) {
		let r = new AbortController(), { signal: i } = r, a = null, o = (e) => {
			let t = e.composedPath()[0];
			return t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
		};
		window.addEventListener("keydown", (e) => {
			if (!(e.ctrlKey || e.metaKey || e.altKey || o(e) || !n.capturing())) {
				if (w.has(e.code) || rt.has(e.code)) {
					if (e.preventDefault(), e.repeat) return;
					w.has(e.code) ? n.jump(!0) : n.duck(!0);
				} else e.code !== "KeyP" && e.code !== "Escape" || e.repeat || (e.preventDefault(), n.pause());
			}
		}, { signal: i }), window.addEventListener("keyup", (e) => {
			w.has(e.code) && n.jump(!1), rt.has(e.code) && n.duck(!1), n.capturing() && e.code === "Space" && !o(e) && e.preventDefault();
		}, { signal: i }), e.addEventListener("pointerdown", (t) => {
			!n.capturing() || t.button > 0 || a || (a = {
				id: t.pointerId,
				y: t.clientY,
				ducking: !1
			}, e.setPointerCapture(t.pointerId), n.jump(!0));
		}, { signal: i }), e.addEventListener("pointermove", (e) => {
			a && e.pointerId === a.id && !a.ducking && e.pointerType !== "mouse" && e.clientY - a.y > lt && (a.ducking = !0, n.jump(!1), n.duck(!0));
		}, { signal: i });
		let s = (e) => {
			a && e.pointerId === a.id && (a.ducking ? n.duck(!1) : n.jump(!1), a = null);
		};
		e.addEventListener("pointerup", s, { signal: i }), e.addEventListener("pointercancel", s, { signal: i }), e.addEventListener("touchmove", (e) => {
			n.capturing() && e.cancelable && e.preventDefault();
		}, {
			signal: i,
			passive: !1
		}), e.addEventListener("contextmenu", (e) => {
			n.capturing() && e.preventDefault();
		}, { signal: i }), t.addEventListener("pointerdown", (e) => {
			e.preventDefault(), t.setPointerCapture(e.pointerId), n.capturing() && n.duck(!0);
		}, { signal: i });
		for (let e of [
			"pointerup",
			"pointercancel",
			"lostpointercapture"
		]) t.addEventListener(e, () => n.duck(!1), { signal: i });
		return t.addEventListener("contextmenu", (e) => e.preventDefault(), { signal: i }), {
			reset() {
				a = null, n.jump(!1), n.duck(!1);
			},
			destroy: () => r.abort()
		};
	}(P.canvas, P.duckButton, {
		capturing: () => c === "playing",
		jump: (e) => {
			e && F(), (j <= 0 || !e) && a.pressJump(e);
		},
		duck: (e) => {
			P.duckButton.classList.toggle("held", e && c === "playing"), a.pressDuck(e);
		},
		pause: R
	}), K = new AbortController(), { signal: q } = K;
	P.game.addEventListener("keydown", (e) => {
		if (c === "playing") return;
		let t = e.target.tagName === "BUTTON";
		if (e.repeat && (e.code === "Space" || e.code === "Enter")) return e.preventDefault();
		c === "paused" && (e.code === "KeyP" || e.code === "Escape") ? (e.preventDefault(), e.stopPropagation(), F(), z()) : t || e.code !== "Space" && e.code !== "Enter" && e.code !== "ArrowUp" || c !== "ready" || (e.preventDefault(), e.stopPropagation(), F(), L());
	}, { signal: q }), document.addEventListener("visibilitychange", () => {
		document.hidden && R(), W();
	}, { signal: q }), window.addEventListener("blur", R, { signal: q }), window.addEventListener("pagehide", B, { signal: q });
	let J = 0, Y = 0, X = () => {
		let { clientWidth: e, clientHeight: t } = s;
		_ && e && t && (e !== J || t !== Y) && (J = e, Y = t, c === "playing" && !a.dead && a.time > 0 && R(), _.resize(e, t, P.touch ? 84 : 0), _.draw());
	}, te = new ResizeObserver(X);
	te.observe(s);
	let ne = new IntersectionObserver(([e]) => {
		A = e.isIntersecting, e.intersectionRatio < .35 && R(), W();
	}, { threshold: [0, .35] });
	ne.observe(s), ee(), P.setBest(m), P.show("start"), t.autoFocus && P.focus(null), tt().then((e) => {
		v || (_ = function(e, t, n, r) {
			let i = e.getContext("2d", { alpha: !1 }), a = function(e) {
				let t = 0, n = 0, r = 1, i = structuredClone(T[0]), a = 0, o = 0, s = 0, c = (e, t, n, r) => {
					for (let i = Math.floor(e / t) - 1; i * t - e < n + t; i++) r(i, i * t - e);
				};
				return {
					setStage(e, i = !1) {
						let a = e % T.length;
						(a !== n || i) && (t = i ? a : n, n = a, r = +!!i, i && l());
					},
					step(e, t) {
						s += e, o += t * e, a += (14 + t * .07) * e, r < 1 && (r = Math.min(1, r + e / 2.4), l());
					},
					drawBack(t, n, r, l) {
						let d = t.createLinearGradient(0, 0, 0, l);
						d.addColorStop(0, E(i.top)), d.addColorStop(1, E(i.bottom)), t.fillStyle = d, t.fillRect(0, 0, n, l), function(t, n, r) {
							let a = n * .5, o = r * 1.02, c = Math.hypot(n, r), l = e ? 0 : s * .02;
							t.fillStyle = E(i.cloud, .1 - i.night * .055), t.beginPath();
							for (let e = 0; e < 18; e++) {
								let n = l + e / 18 * Math.PI * 2;
								t.moveTo(a, o), t.lineTo(a + Math.cos(n) * c, o + Math.sin(n) * c), t.lineTo(a + Math.cos(n + .175) * c, o + Math.sin(n + .175) * c);
							}
							t.fill();
						}(t, n, l), function(e, t, n) {
							if (!(i.night < .05)) for (let r = 0; r < 38; r++) {
								let a = .45 + .55 * Math.sin(s * (1 + D(r)) + r);
								e.fillStyle = `rgba(255,255,255,${(i.night * a * .8).toFixed(3)})`;
								let o = 1 + D(r + 50) * 1.8;
								e.fillRect(D(r + 9) * t, D(r + 90) * n * .75, o, o);
							}
						}(t, n, l), function(t, n, r) {
							t.strokeStyle = E(i.cloud, .16 + i.night * .16), t.lineWidth = 6, t.lineCap = t.lineJoin = "round", c(o * .05, 260, n, (n, i) => {
								let a = r * (.16 + D(n) * .36);
								t.save(), t.translate(i + D(n + 3) * 90, a + (e ? 0 : Math.sin(s * .7 + n) * 6)), t.rotate((D(n + 7) - .5) * .5), t.beginPath();
								let o = Math.abs(n) % 3;
								o === 0 ? (t.arc(0, 0, 20, 0, 7), t.moveTo(-9, 20), t.lineTo(-18, 38)) : o === 1 ? (t.roundRect(-32, -23, 64, 46, 5), t.moveTo(-32, -9), t.lineTo(32, -9)) : (t.moveTo(-18, -13), t.lineTo(-34, 0), t.lineTo(-18, 13), t.moveTo(5, -20), t.lineTo(-6, 20), t.moveTo(18, -13), t.lineTo(34, 0), t.lineTo(18, 13)), t.stroke(), t.restore();
							});
						}(t, n, l), function(e, t, n) {
							for (let [r, o, s, l] of [[
								.5,
								330,
								.7,
								.45
							], [
								1,
								430,
								1.1,
								.85
							]]) e.fillStyle = E(i.cloud, l), c(a * r, o, t, (t, r) => {
								let i = s * (.75 + D(t * 3 + o) * .5), a = n * (.1 + D(t + o) * .38);
								r += D(t + 5) * 120, e.beginPath(), e.roundRect(r, a - 13 * i, 118 * i, 26 * i, 13 * i), e.moveTo(r + 65 * i, a - 13 * i), e.arc(r + 42 * i, a - 13 * i, 23 * i, 0, 7), e.moveTo(r + 91 * i, a - 9 * i), e.arc(r + 74 * i, a - 9 * i, 17 * i, 0, 7), e.fill();
							});
						}(t, n, l), function(e, t, n) {
							let r = E(i.cloud, .22 + i.night * .35);
							c(o * .12, 118, t, (t, a) => {
								let o = 74 + D(t + 21) * 88;
								e.fillStyle = E(i.far), e.beginPath();
								let s = Math.floor(D(t + 40) * 4);
								if (s === 0) e.moveTo(a + 42, n - o), e.lineTo(a + 70, n - o), e.lineTo(a + 70, n - o * .62), e.lineTo(a + 112, n), e.lineTo(a, n), e.lineTo(a + 42, n - o * .62), e.closePath(), e.roundRect(a + 36, n - o - 8, 40, 10, 5), e.fill(), e.fillStyle = r, e.beginPath(), e.moveTo(a + 32, n - o * .36), e.lineTo(a + 80, n - o * .36), e.lineTo(a + 100, n - 8), e.lineTo(a + 12, n - 8), e.fill();
								else if (s === 1) {
									e.roundRect(a + 14, n - o, 66, o + 6, 6), e.fill(), e.fillStyle = r;
									for (let t = 0; t < Math.floor(o / 20) - 1; t++) e.fillRect(a + 24, n - o + 12 + t * 20, t % 3 == 1 ? 30 : 46, 6);
								} else if (s === 2) e.roundRect(a + 4, n - o * .8, 104, o * .8 + 6, 7), e.fill(), e.fillStyle = r, e.fillRect(a + 4, n - o * .8 + 14, 104, 4), e.fillRect(a + 16, n - o * .8 + 28, 34, 26), e.fillRect(a + 58, n - o * .8 + 28, 38, 6), e.fillRect(a + 58, n - o * .8 + 40, 26, 6);
								else {
									for (let r = 0; r < 3; r++) e.roundRect(a + 10 + r * 32, n - o * (.6 + D(t + r) * .35), 23, o, 11);
									e.fill();
								}
							});
						}(t, n, l), function(e, t, n) {
							e.fillStyle = E(i.near), e.beginPath(), e.moveTo(0, n + 4);
							let r = o * .3;
							for (let i = 0; i <= t + 24; i += 24) e.lineTo(i, n - 26 - Math.sin((i + r) * .0082) * 15 - Math.sin((i + r) * .019) * 8);
							e.lineTo(t + 24, n + 4), e.fill(), c(r, 390, t, (t, r) => {
								let a = r + D(t + 60) * 160;
								e.fillStyle = E(i.near), e.beginPath(), D(t + 70) > .45 ? (e.arc(a, n - 22, 36, Math.PI, 0), e.fill(), e.strokeStyle = E(i.cloud, .35), e.lineWidth = 3, e.beginPath(), e.arc(a, n - 22, 26, Math.PI * 1.1, Math.PI * 1.45), e.stroke()) : (e.fillRect(a - 2.5, n - 100, 5, 90), e.arc(a, n - 100, 7, 0, 7), e.fill(), e.fillStyle = E(i.cloud, .45 + .45 * Math.sin(s * 3 + t)), e.beginPath(), e.arc(a, n - 100, 3.4, 0, 7), e.fill());
							});
						}(t, n, l), function(e, t, n, r) {
							e.fillStyle = E(i.ground), e.fillRect(0, r, t, n - r), e.lineWidth = 3, e.lineJoin = "round", e.lineCap = "round", e.textAlign = "left", e.font = "600 15px ui-monospace,Menlo,Consolas,monospace";
							for (let a = 0, s = r + 44; s < n + 20; a++, s += 62) c(o, 250, t, (t, n) => {
								let r = t * 7 + a * 31;
								if (e.fillStyle = e.strokeStyle = E(i.trace, Math.max(.35, .95 - a * .12)), D(r) < .45) {
									e.fillText(O[Math.floor(D(r + 2) * O.length)], n + 20 + a % 2 * 90, s + 14);
									return;
								}
								let o = D(r + 4) > .5 ? 18 : -14;
								e.beginPath(), e.moveTo(n + 20, s + 8), e.lineTo(n + 86, s + 8), e.lineTo(n + 104, s + 8 + o), e.lineTo(n + 176, s + 8 + o), e.stroke(), e.beginPath(), e.arc(n + 20, s + 8, 5, 0, 7), e.arc(n + 180, s + 8 + o, 5, 0, 7), e.fill();
							});
							e.fillStyle = "#fdfefe", e.fillRect(0, r, t, 17), e.fillStyle = "#cfe3fd", c(o, 92, t, (t, n) => e.fillRect(n, r, 46, 17)), e.fillStyle = u, e.fillRect(0, r - 2, t, 5), e.fillRect(0, r + 15, t, 4), c(o, 92, t, (t, n) => {
								e.fillRect(n, r, 2.6, 17), e.fillRect(n + 46, r, 2.6, 17), D(t) > .6 && e.fillRect(n + 12, r + 8, 14, 2.4);
							});
						}(t, n, r, l);
					}
				};
				function l() {
					let e = r * r * (3 - 2 * r);
					for (let r of [
						"top",
						"bottom",
						"cloud",
						"far",
						"near",
						"ground",
						"trace"
					]) for (let a = 0; a < 3; a++) i[r][a] = T[t][r][a] + (T[n][r][a] - T[t][r][a]) * e;
					i.night = T[t].night + (T[n].night - T[t].night) * e;
				}
			}(r), o = function() {
				let e = {
					stride: 0,
					run: 0,
					air: 0,
					rise: 0,
					duck: 0,
					stretch: 1,
					tilt: 0,
					slosh: 0,
					fill: 0,
					wave: 1,
					dazed: 0,
					face: "happy",
					time: 0
				}, t = 0, n = 0, r = 0, i = null, a = {
					active: !1,
					y: 0,
					vy: 0,
					x: 0,
					spin: 0,
					age: 0,
					bounced: !1
				};
				return {
					pose: e,
					tumble: a,
					show: (e, t) => {
						i = e, r = t;
					},
					kick(e) {
						t += e;
					},
					splash(e) {
						n += e;
					},
					hit() {
						Object.assign(a, {
							active: !0,
							y: 0,
							vy: 430,
							x: 0,
							spin: 0,
							age: 0,
							bounced: !1
						}), t = -5, n += 9;
					},
					reset() {
						Object.assign(a, {
							active: !1,
							y: 0,
							vy: 0,
							x: 0,
							spin: 0,
							age: 0,
							bounced: !1
						}), e.dazed = 0, e.tilt = 0, i = null;
					},
					step(o, s, c) {
						e.time += o;
						let l = s.hero, u = c && !l.grounded, d = Math.max(-1, Math.min(1, l.vy / 700));
						e.run = k(e.run, c && !s.dead ? 1 : 0, 12, o), e.air = k(e.air, u || a.active && !a.bounced ? 1 : 0, 22, o), e.rise = k(e.rise, u ? d : 0, 16, o), e.duck = k(e.duck, c && l.ducking && !s.dead ? 1 : 0, 26, o);
						let f = +(!c && e.time % 4.2 < 2.6);
						e.wave = k(e.wave, f, 8, o), s.dead || (e.stride += o * (c ? 9 + s.speed * .013 : 0));
						let p = u ? 1 + Math.abs(d) * .09 : 1;
						t += ((p - e.stretch) * 420 - t * 19) * o, e.stretch = Math.max(.6, Math.min(1.35, e.stretch + t * o));
						let m = e.run * .05;
						if (n += ((m * .9 + Math.sin(e.stride) * .05 * e.run - e.slosh) * 130 - n * 5) * o, e.slosh = Math.max(-.28, Math.min(.28, e.slosh + n * o)), e.fill = k(e.fill, s.drops / 12, 6, o), a.active) {
							a.age += o, (!a.bounced || a.y > 0) && (a.vy -= 1700 * o, a.y += a.vy * o, a.x -= 95 * o, a.y <= -l.y && (a.y = -l.y, a.bounced || (a.bounced = !0, t = -7, n -= 7), a.vy = 0));
							let r = a.bounced ? 1 : Math.min(1, a.age / .52);
							e.tilt = -Math.PI * 2 * r * (2 - r), a.bounced && (e.tilt = Math.sin(a.age * 2.4) * .05, e.dazed = k(e.dazed, 1, 14, o));
						} else {
							let t = u ? -d * .13 + .05 : m + e.duck * .04;
							e.tilt = k(e.tilt, c ? t : Math.sin(e.time * 1.8) * .02, 14, o);
						}
						(r -= o) <= 0 && (i = null), s.dead ? e.face = "dizzy" : i ? e.face = i : e.duck > .5 ? e.face = "squeeze" : u && d < -.35 ? e.face = "wow" : c && s.time > 45 && !u ? e.face = "focused" : !c && e.time % 4.2 > 3.1 && e.time % 4.2 < 3.9 ? e.face = "wow" : e.face = "happy";
					}
				};
			}(), s = function() {
				let e = Array.from({ length: oe }, () => ({
					kind: "dust",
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
					}, n), t = (t + 1) % oe;
				}, r = (e, t) => e + Math.random() * (t - e);
				return {
					clear: () => e.forEach((e) => e.age = e.life = 0),
					dust(e, t, i, a) {
						for (let o = 0; o < i; o++) n({
							kind: "dust",
							x: e + r(-14, 14),
							y: t - r(0, 5),
							vx: r(-120, 10),
							vy: r(-60, -10),
							g: 60,
							life: r(.3, .55),
							size: r(3, 7),
							color: a
						});
					},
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
					rain(e, t, i, a) {
						for (let o = 0; o < i; o++) n({
							kind: "confetti",
							x: r(0, e),
							y: t - r(0, 140),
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
							t.globalAlpha = Math.min(1, (1 - e) * 2.2), t.fillStyle = n.color, n.kind === "star" ? x(t, n.x, n.y, n.size * 1.4, n.color, 1.6) : n.kind === "ring" ? (t.strokeStyle = n.color, t.lineWidth = 7 * (1 - e), t.beginPath(), t.arc(n.x, n.y, n.size * (.3 + .7 * Math.sqrt(e)), 0, 7), t.stroke()) : n.kind === "text" ? (t.font = `800 ${n.size}px "Inter Tight Variable","Inter Tight",system-ui,sans-serif`, t.textAlign = "center", t.lineJoin = "round", t.lineWidth = n.size * .28, t.strokeStyle = "#0b0c16", t.strokeText(n.text, n.x, n.y), t.fillText(n.text, n.x, n.y)) : n.kind === "confetti" ? (t.save(), t.translate(n.x, n.y), t.rotate(n.spin * n.age), t.scale(1, Math.cos(n.spin * n.age * 1.3)), t.fillRect(-n.size, -n.size / 2, n.size * 2, n.size), t.restore()) : (t.beginPath(), t.arc(n.x, n.y, n.size * (n.kind === "dust" ? 1 + e * .8 : 1 - e * .5), 0, 7), t.fill());
						}
						t.globalAlpha = 1;
					}
				};
			}(), c = {
				y: new Float32Array(se),
				t: 0,
				i: 0
			}, l = {
				green: {
					on: 0,
					shown: !1
				},
				blue: {
					on: 0,
					shown: !1
				}
			}, d = {
				w: 900,
				h: 520,
				ground: 420,
				scale: 1,
				dpr: 1,
				portrait: !1
			}, m = 0, h = 0, g = 0, _ = 0, v = 0, y = 0, C = {
				shield: "",
				boost: "",
				full: ""
			}, w = () => d.portrait ? Math.min(2.5, d.ground * .42 / 104) : Math.min(2.5, d.ground * .56 / 104);
			return {
				view: d,
				resize: function(t, r, i) {
					d.dpr = Math.min(2, window.devicePixelRatio || 1);
					let a = Math.max(Math.min(r / 520, t / 520), t / 1200);
					a = Math.min(a, r / 380), d.scale = a, d.w = t / a, d.h = r / a, d.portrait = t < r * 1.05, d.ground = d.portrait ? d.h * .67 : d.h - Math.max(64, d.h * .17, i / a), e.width = Math.round(t * d.dpr), e.height = Math.round(r * d.dpr), n.resize(d.w);
				},
				step: function(e, t) {
					let r = t && !n.dead;
					if (m = t ? Math.min(1, m + e / .7) : 0, v > 0) v -= e;
					else {
						for (h = Math.max(0, h - e * 2.6), g = Math.max(0, g - e * 3.2), _ = Math.max(0, _ - e * 2.4), a.step(e, r ? n.speed : t ? 0 : 26), o.step(e, n, t), s.step(e, r ? n.speed : 0), r && n.hero.grounded && (y -= e) < 0 && (y = n.hero.ducking ? .05 : .17, s.dust(n.hero.x - 22, d.ground, 1, "rgba(255,255,255,.75)")), c.t += e; c.t > 1 / 120;) c.t -= 1 / 120, c.i = (c.i + 1) % se, c.y[c.i] = n.hero.y;
						for (let r of ["green", "blue"]) {
							let i = l[r];
							i.shown = t && !n.dead && (r === "green" ? n.shield : n.boost > 0), i.on += (+!!i.shown - i.on) * (1 - Math.exp(-7 * e));
						}
					}
				},
				draw: function() {
					let { w: e, h: u, ground: v, scale: y, dpr: C } = d, T = o.pose.time, E = function() {
						let e = m * m * (3 - 2 * m), t = d.portrait ? d.w * .5 : d.w * .73;
						return {
							x: t + (n.hero.x - t) * e,
							zoom: w() + (1 - w()) * e,
							k: e
						};
					}();
					if (i.setTransform(y * C, 0, 0, y * C, 0, 0), h > 0 && !r) {
						let t = h * h * 9;
						i.translate(Math.sin(T * 71) * t, Math.cos(T * 83) * t), i.fillStyle = "#0d5fd0", i.fillRect(-20, -20, e + 40, u + 40), i.translate(-t, -t), i.scale(1 + 2 * t / e, 1 + 2 * t / e);
					}
					i.imageSmoothingQuality = "high", a.drawBack(i, e, u, v);
					for (let e of n.obstacles) e.broken || ie(i, e, v);
					for (let e of n.dropItems) ae(i, e.x, v - e.y, e.phase);
					t.setScale(p * y * C);
					let D = n.buddy;
					if (D) {
						let e = v - D.y + Math.sin(D.phase * 3) * 6;
						i.save(), i.translate(D.x, e + 24), S(i, t, D.kind, D.phase * 5, .5), i.restore(), i.beginPath(), i.arc(D.x, e, 42, 0, 7), i.fillStyle = "rgba(255,255,255,.1)", i.fill(), i.lineWidth = 3, i.strokeStyle = "rgba(255,255,255,.9)", i.stroke(), i.beginPath(), i.arc(D.x, e, 33, Math.PI * 1.08, Math.PI * 1.4), i.lineWidth = 4, i.stroke();
					}
					if (function(e) {
						let r = 0;
						for (let a of ["green", "blue"]) {
							let o = l[a];
							if (o.on < .02) continue;
							let s = 60 + (r && l.green.shown ? 46 : 0);
							r++;
							let u = r * 13, f = c.y[(c.i - u + se) % se];
							a === "blue" && n.boost > 0 && n.boost < 1.6 && Math.sin(e * 22) > .3 || (i.save(), i.translate(n.hero.x - s - (1 - o.on) * 160, d.ground - f), S(i, t, a, e * 17 + r, f > 0 ? .3 : 1, f > 0 ? 1.06 : 1, f > 0 ? -.12 : .05), i.restore());
						}
					}(T), E.k < .6) {
						let e = E.k * 420;
						t.setScale(p * E.zoom * y * C);
						for (let [n, r] of [["green", -1], ["blue", 1]]) {
							let a = Math.max(0, Math.sin(T * 5 + r)) * 7;
							i.save(), i.translate(E.x + r * (79 * E.zoom) + r * e * .4, v - a * E.zoom + e), i.scale(E.zoom * .92, E.zoom * .92), S(i, t, n, T * 5, .35, 1 + Math.sin(T * 5 + r) * .03), i.restore();
						}
					}
					let O = n.hero.y + o.tumble.y;
					if (i.fillStyle = `rgba(5,13,36,${.24 / (1 + O / 60)})`, i.beginPath(), i.ellipse(E.x + o.tumble.x, v + 4, 38 * E.zoom * (1 - Math.min(.5, O / 330)), 5 * E.zoom ** .5, 0, 0, 7), i.fill(), t.setScale(f * E.zoom * y * C), i.save(), i.translate(E.x + o.tumble.x, v - O), i.scale(E.zoom, E.zoom), o.tumble.active && !o.tumble.bounced) {
						i.translate(0, -48), i.rotate(o.pose.tilt), i.translate(0, 48);
						let e = o.pose.tilt;
						o.pose.tilt = 0, b(i, t, o.pose), o.pose.tilt = e;
					} else n.safe > 0 && (i.globalAlpha = Math.sin(T * 34) > 0 || n.safe > 1.3 - .15 ? 1 : .45), b(i, t, o.pose), i.globalAlpha = 1, function(e, t, n, r) {
						if (!(n <= 0)) for (let i = 0; i < 3; i++) {
							let a = t * 4 + i * Math.PI * 2 / 3;
							x(e, Math.cos(a) * 34, r + Math.sin(a) * 9, (6 + Math.sin(a) * 1.5) * n, i === 1 ? "#6dc4fc" : "#fff", 2.2);
						}
					}(i, T, o.pose.dazed, -112);
					i.restore(), s.draw(i), _ > 0 && !r && (i.fillStyle = `rgba(255,255,255,${_ * _})`, i.fillRect(0, 0, e, u)), g > 0 && (i.fillStyle = `rgba(255,255,255,${g})`, i.fillRect(0, 0, e, u));
				},
				onEvent: function(e) {
					let t = n.hero.x, r = d.ground - n.hero.y;
					switch (e.type) {
						case "jump":
							o.kick(3.2), o.splash(-1.6), s.dust(t - 8, d.ground, 6, "rgba(255,255,255,.9)");
							break;
						case "land":
							o.kick(-4.4), o.splash(1.8), s.dust(t, d.ground, 8, "rgba(255,255,255,.9)");
							break;
						case "drop":
							s.burst("splash", e.x, d.ground - e.y, 6, [
								"#1677f2",
								"#6dc4fc",
								"#fff"
							], .55), o.splash(.8);
							break;
						case "full":
							o.show("happy", 1.4), o.kick(3), s.ring(t, r - 50, 95), s.burst("splash", t, r - 104, 20, [
								"#1677f2",
								"#6dc4fc",
								"#fff"
							]), s.text(t + 20, r - 128, C.full, "#fff", 21);
							break;
						case "buddy":
							o.show("happy", 1.2), s.ring(e.x, d.ground - e.y, 60, e.kind === "green" ? "#7ad489" : "#6dc4fc"), s.burst("star", e.x, d.ground - e.y, 9, [e.kind === "green" ? "#7ad489" : "#6dc4fc", "#fff"], .8), s.text(t + 34, r - 128, e.kind === "green" ? C.shield : C.boost, "#fff", 21);
							break;
						case "shieldUsed":
							o.show("wow", .8), h = .5, _ = .35, s.ring(t, r - 50, 90, "#7ad489"), s.burst("star", e.x, d.ground - e.y, 14, [
								"#7ad489",
								"#fff",
								"#ffd34d"
							]);
							break;
						case "milestone":
							_ = .4, o.show("happy", 1.4), s.rain(d.w, 0, 46, ce), a.setStage(Math.round(e.score / 500));
							break;
						case "record":
							s.burst("star", t, r - 90, 14, ["#ffd34d", "#fff"]);
							break;
						case "hit": o.hit(), h = 1, _ = .75, v = .09, s.ring(e.x, d.ground - e.y, 80), s.burst("star", e.x, d.ground - e.y, 10, ["#ffd34d", "#fff"]), s.burst("splash", t, r - 80, 16, ["#1677f2", "#6dc4fc"], .9);
					}
				},
				setLabels: (e) => {
					C = e;
				},
				reset(e) {
					o.reset(), s.clear(), c.y.fill(0), l.green.on = l.blue.on = 0, h = _ = v = 0, a.setStage(0, e), e && (g = 1, m = 1);
				},
				celebrate: () => s.rain(d.w, 0, 70, ce),
				destroy() {
					e.width = e.height = 0;
				}
			};
		}(P.canvas, e, a, o), _.setLabels(l[d]), X(), P.game.classList.add("loaded"), W(), C && L());
	}).catch((e) => console.error("WebLab Run could not load its pictures", e));
	let Z = {
		get state() {
			return c;
		},
		start: L,
		pause: R,
		resume: z,
		setMuted(e) {
			y = !0, g = e, r.setMuted(e), n.set("muted", e ? "1" : "0"), r.unlock(), P.setMuted(e), i.button();
		},
		destroy() {
			v || (B(), v = !0, U.set(!1), K.abort(), te.disconnect(), ne.disconnect(), G.destroy(), r.destroy(), _?.destroy(), P.destroy(), s.remove());
		}
	};
	return r.setMuted(g), Z;
};
export { n as createGame, n as default };
