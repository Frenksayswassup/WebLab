var z = {
	sq: {
		play: "Luaj",
		again: "Luaj përsëri",
		resume: "Vazhdo",
		paused: "Pauzë",
		over: "Loja mbaroi",
		perfect: "Lojë perfekte!",
		record: "Rekord i ri personal!",
		recordLive: "Rekord i ri!",
		score: "Pikët",
		best: "Rekordi",
		level: "Niveli",
		length: "Gjatësia",
		tagline: "Mblidh biskotat, rritu dhe thyej rekordin tënd.",
		move: "Lëviz",
		swipe: "Rrëshqit gishtin",
		pause: "Pauzë",
		ready: "Gati?",
		go: "Nisu!",
		games: "Lojërat",
		restart: "Nis nga fillimi",
		sound: "Zëri",
		soundOn: "Ndiz zërin",
		soundOff: "Fik zërin",
		pad: "Butonat e drejtimit",
		on: "Ndezur",
		off: "Fikur",
		up: "Lart",
		right: "Djathtas",
		down: "Poshtë",
		left: "Majtas",
		share: "Ndaj rezultatin",
		copied: "U kopjua",
		shareText: (e) => `Bëra ${e} pikë në WebLab Snake. A më kalon dot?`,
		double: "Pikë x2!",
		slow: "Më ngadalë!",
		combo: "Kombo",
		gameLabel: "WebLab Snake, loja klasike e gjarprit"
	},
	en: {
		play: "Play",
		again: "Play again",
		resume: "Resume",
		paused: "Paused",
		over: "Game over",
		perfect: "Perfect game!",
		record: "New personal record!",
		recordLive: "New record!",
		score: "Score",
		best: "Best",
		level: "Level",
		length: "Length",
		tagline: "Eat the cookies, grow longer and beat your own record.",
		move: "Move",
		swipe: "Swipe",
		pause: "Pause",
		ready: "Ready?",
		go: "Go!",
		games: "Games",
		restart: "Restart",
		sound: "Sound",
		soundOn: "Turn sound on",
		soundOff: "Turn sound off",
		pad: "Direction buttons",
		on: "On",
		off: "Off",
		up: "Up",
		right: "Right",
		down: "Down",
		left: "Left",
		share: "Share score",
		copied: "Copied",
		shareText: (e) => `I scored ${e} in WebLab Snake. Can you beat me?`,
		double: "Double points!",
		slow: "Slow motion!",
		combo: "Combo",
		gameLabel: "WebLab Snake, the classic snake game"
	}
}, 
// src/weblab-snake/input.ts
V = {
	ArrowUp: 0,
	KeyW: 0,
	ArrowRight: 1,
	KeyD: 1,
	ArrowDown: 2,
	KeyS: 2,
	ArrowLeft: 3,
	KeyA: 3
}, q = 16, 
// src/weblab-snake/render/layout.ts
r = (e, t) => e < t * 1.15, i = .55, a = 52, o = (e, t, n) => Math.max(t, Math.min(n, e));
function s(e, t, n, s, c, l) {
	let u = r(e, t), d = (e) => Math.max(4, Math.floor(e * l) / l);
	if (u) {
		let r = c ? o(t * .2, 118, 168) + 18 : 18, l = d(Math.min(a, (e - 12) / (n + i), (t - 98 - r) / s)), f = l * n, p = l * s;
		return {
			tall: u,
			cell: l,
			w: f,
			h: p,
			x: (e - f) / 2,
			y: 98 + (t - 98 - r - p) * .35
		};
	}
	let f = t < 460 ? 12 : 26, p = o(e * .15, 108, 210), m = c ? Math.max(p, 164) : p, h = d(Math.min((e - p - m) / n, (t - f * 2) / s, (t - 16) / (s + i))), g = h * n, _ = h * s;
	return {
		tall: u,
		cell: h,
		w: g,
		h: _,
		x: o((e - g) / 2, p, e - m - g),
		y: (t - _) / 2
	};
}
// src/weblab-snake/config.ts
var c = [
	{
		score: 0,
		speed: 5.4
	},
	{
		score: 120,
		speed: 6.4
	},
	{
		score: 350,
		speed: 7.5
	},
	{
		score: 750,
		speed: 8.6
	},
	{
		score: 1400,
		speed: 9.7
	}
], l = {
	score: 3e3,
	speed: 10.6
}, u = {
	food: 10,
	combo: 2,
	star: 50,
	buddy: 30
}, d = [4, 6], f = {
	star: 7,
	green: 9,
	blue: 9
}, p = .65, 
// src/weblab-snake/world.ts
m = [
	0,
	1,
	0,
	-1
], h = [
	-1,
	0,
	1,
	0
];
function g(e) {
	let t = c.length;
	for (; t > 1 && e < c[t - 1].score;) t--;
	return t;
}
function _(e = Math.random) {
	let t = /* @__PURE__ */ new Uint8Array(221), n = [], r = 0, i = !1, a = 0, o = 0, s = 0, _ = 0, v = {
		cols: 17,
		rows: 13,
		body: [],
		tailFrom: 0,
		tailBefore: 0,
		grew: !1,
		dir: 1,
		aim: 1,
		progress: 1,
		food: 0,
		extra: null,
		score: 0,
		eaten: 0,
		level: 1,
		combo: 0,
		comboLeft: 0,
		double: 0,
		slow: 0,
		dead: !1,
		full: !1,
		events: [],
		get speed() {
			return _;
		},
		reset(e, l = 0) {
			v.cols = e ? 13 : 17, v.rows = e ? 17 : 13, t = new Uint8Array(v.cols * v.rows), n.length = v.events.length = v.body.length = 0, v.dir = +!e, v.aim = v.dir;
			let u = e ? v.cols >> 1 : 5, d = e ? v.rows - 6 : v.rows >> 1;
			for (let e = 0; e < 3; e++) {
				let n = (d - h[v.dir] * e) * v.cols + u - m[v.dir] * e;
				v.body.push(n), t[n] = 1;
			}
			v.tailFrom = v.body[2] - h[v.dir] * v.cols - m[v.dir], v.tailBefore = v.tailFrom - h[v.dir] * v.cols - m[v.dir], v.grew = v.dead = v.full = !1, v.progress = 1, v.extra = null, v.score = v.eaten = v.combo = v.comboLeft = v.double = v.slow = 0, v.level = 1, r = l, i = l === 0, a = s = 0, o = 4, _ = c[0].speed, v.food = v.body[0] + (h[v.dir] * v.cols + m[v.dir]) * 5;
		},
		steer(e) {
			if (v.dead || n.length >= 3) return !1;
			let t = n.length ? n[n.length - 1] : v.dir;
			return e % 2 != t % 2 && (n.push(e), !0);
		},
		step(e) {
			if (v.dead || v.full) return;
			v.double = Math.max(0, v.double - e), v.slow = Math.max(0, v.slow - e), v.comboLeft > 0 && (v.comboLeft -= e) <= 0 && (v.combo = 0), v.extra && (v.extra.left -= e) <= 0 && (v.events.push({
				type: "missed",
				cell: v.extra.cell
			}), v.extra = null);
			let t = function(e) {
				let t = g(e), n = c[t - 1], r = c[t] ?? l;
				return n.speed + (r.speed - n.speed) * Math.min(1, (e - n.score) / (r.score - n.score));
			}(v.score) * (v.slow > 0 ? p : 1);
			for (_ += (t - _) * (1 - Math.exp(-e * 3)), v.progress += e * _; v.progress >= 1 && !v.dead && !v.full;) {
				if (!b()) {
					if (v.progress = 1, (a += e) < .09) return;
					let t = v.body[0] % v.cols + m[v.aim], n = Math.floor(v.body[0] / v.cols) + h[v.aim];
					v.dead = !0, v.events.push({
						type: "crash",
						wall: t < 0 || n < 0 || t >= v.cols || n >= v.rows
					});
					return;
				}
				a = 0, --v.progress;
			}
		}
	};
	function y(e) {
		let n = v.body[0], r = n % v.cols + m[e], i = Math.floor(n / v.cols) + h[e];
		if (r < 0 || i < 0 || r >= v.cols || i >= v.rows) return -1;
		let a = i * v.cols + r;
		return t[a] && a !== v.body[v.body.length - 1] ? -1 : a;
	}
	function b() {
		let r = n.length ? n[0] : v.dir, i = y(r);
		for (; i < 0 && n.length > 1;) n.shift(), r = n[0], i = y(r);
		return v.aim = r, i < 0 ? !1 : (n.shift(), r !== v.dir && v.events.push({ type: "turn" }), v.dir = r, v.grew = i === v.food, v.grew || (v.tailBefore = v.tailFrom, v.tailFrom = v.body.pop(), t[v.tailFrom] = 0), v.body.unshift(i), t[i] = 1, v.grew ? function(t) {
			v.eaten++, v.combo = Math.min(5, v.combo + 1), v.comboLeft = 4;
			let n = x(u.food + u.combo * (v.combo - 1));
			if (v.events.push({
				type: "food",
				cell: t,
				points: n,
				combo: v.combo
			}), v.food = S(3), v.food < 0) v.full = !0, v.events.push({ type: "full" });
			else if (!v.extra && --o <= 0) {
				let t = S(4);
				if (t < 0) return;
				let n = s < 3 ? [
					"star",
					"green",
					"blue"
				][s] : e() < .4 ? "star" : e() < .5 ? "green" : "blue";
				s++, o = d[0] + Math.floor(e() * (d[1] - d[0] + 1)), v.extra = {
					kind: n,
					cell: t,
					left: f[n]
				};
			}
		}(i) : v.extra?.cell === i && function() {
			let { kind: e, cell: t } = v.extra;
			v.extra = null;
			let n = x(e === "star" ? u.star : u.buddy);
			e === "green" && (v.double = 10), e === "blue" && (v.slow = 8), v.events.push({
				type: "extra",
				kind: e,
				cell: t,
				points: n
			});
		}(), !0);
	}
	function x(e) {
		let t = e * (v.double > 0 ? 2 : 1);
		v.score += t;
		let n = g(v.score);
		return n > v.level && v.events.push({
			type: "level",
			level: n
		}), v.level = n, !i && v.score > r && (i = !0, v.events.push({ type: "record" })), t;
	}
	function S(n) {
		let r = v.body[0] % v.cols, i = Math.floor(v.body[0] / v.cols), a = -1, o = -1, s = 0, c = 0;
		for (let l = 0; l < t.length; l++) t[l] || l === v.food || l === v.extra?.cell || (Math.abs(l % v.cols - r) + Math.abs(Math.floor(l / v.cols) - i) >= n ? e() * ++s < 1 && (a = l) : e() * ++c < 1 && (o = l));
		return a >= 0 ? a : o;
	}
	return v.reset(!1), v;
}
// src/weblab-snake/render/mascots.ts
var v = "#0b0c16", y = "#1677f2", b = {
	x: 519,
	y: 530
}, x = (e, t, n) => e + (t - e) * n, S = (e, t, n) => [x(e[0], t[0], n), x(e[1], t[1], n)];
function C(e, t, n, r, i, a) {
	e.beginPath(), e.moveTo(t[0], t[1]), e.quadraticCurveTo(n[0], n[1], r[0], r[1]), e.lineWidth = i, e.strokeStyle = a, e.stroke();
}
var w = [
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
], T = [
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
function ee(e, t, n, r) {
	e.save(), e.scale(r / 544, r / 544), e.lineCap = e.lineJoin = "round";
	let i = Math.sin(n.time * 2.6) * .012;
	e.scale(1 / Math.sqrt(n.stretch) - i, n.stretch + i), e.translate(-b.x, -b.y);
	let a = Math.sin(n.time * 7) * .05, o = ["footL", "footR"].map((e, t) => {
		let r = t ? 1 : -1;
		return {
			name: e,
			hip: [t ? 588 : 452, 770],
			x: (t ? 626 : 410) + r * n.dazed * 24,
			y: 822,
			r: r * a + r * n.dazed * .3
		};
	}), s = (n.wing + 1) / 2, c = S([176, 712], [150, 398], s), l = S([870, 712], [892, 398], s);
	c = S(c, [237, 648], n.wave), l = S(l, [789 + Math.sin(n.time * 7) * 26, 284 + Math.abs(Math.sin(n.time * 7)) * 8], n.wave), c = S(c, [160, 560], n.dazed), l = S(l, [880, 560], n.dazed);
	let u = [x(345, 312, n.wave), x(545, 612, n.wave)], d = [x(695, 700, n.wave), x(545, 520, n.wave)], f = [(c[0] + u[0]) / 2 - 14, (c[1] + u[1]) / 2 + 26], p = S([(l[0] + d[0]) / 2 + 14, (l[1] + d[1]) / 2 + 26], [l[0], x(d[1], l[1], .42) + 20], n.wave);
	for (let r of [!0, !1]) {
		for (let i of n.limbs ? o : []) C(e, i.hip, [(i.hip[0] + i.x) / 2, (i.hip[1] + i.y) / 2], [i.x - 4, i.y - 12], r ? 78 : 30, r ? "#fff" : v), e.save(), e.translate(i.x, i.y), e.rotate(i.r), r ? t.rim(e, i.name, -72, -42) : t.part(e, i.name, -72, -42), e.restore();
		for (let [i, a, o] of n.limbs ? [[
			u,
			f,
			c
		], [
			d,
			p,
			l
		]] : []) r ? (C(e, i, a, o, 116, "#fff"), t.rim(e, "hand", o[0] - 54, o[1] - 54)) : (C(e, i, a, o, 68, v), C(e, i, a, o, 38, "#fdfefe"), t.part(e, "hand", o[0] - 54, o[1] - 54));
		r && t.rim(e, "body");
	}
	t.part(e, "body"), function(e, t, n) {
		let r = (e) => 628 + (e - 519) * n.slosh + Math.sin(e * .026 + n.time * 5) * 5 + Math.sin(e * .011 - n.time * 3) * 4;
		e.save(), e.beginPath(), w.forEach(([t, n], r) => r ? e.lineTo(t, n) : e.moveTo(t, n)), e.closePath(), e.clip(), e.beginPath(), e.moveTo(260, 780);
		for (let t = 260; t <= 780; t += 26) e.lineTo(t, r(t));
		e.lineTo(780, 780), e.fillStyle = y, e.fill(), e.fillStyle = "rgba(255,255,255,.55)";
		for (let [t, i, a] of T) {
			let o = (n.time * a + t * .013) % 1, s = t + Math.sin(n.time * 2 + t) * 5;
			e.beginPath(), e.arc(s, x(752, r(s) + i, o), i * Math.min(1, o * 6, (1 - o) * 6), 0, 7), e.fill();
		}
		e.restore(), e.save(), e.translate(517, 694), e.rotate(Math.max(-.12, Math.min(.12, n.slosh * .5))), t.part(e, "code", -65, -38 + Math.sin(n.time * 3) * 2), e.restore();
	}(e, t, n), function(e, t, n) {
		e.save(), e.translate(n.lookX * 16, n.lookY * 11), t.part(e, "cheekL"), t.part(e, "cheekR"), e.strokeStyle = e.fillStyle = v, e.lineWidth = 15;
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
}
function te(e, t, n, r, i = 26) {
	if (!(n <= 0)) for (let a = 0; a < 3; a++) {
		let o = t * 4 + a * Math.PI * 2 / 3;
		E(e, Math.cos(o) * i, r + Math.sin(o) * i * .27, (5 + Math.sin(o) * 1.2) * n, a === 1 ? "#6dc4fc" : "#fff", 2);
	}
}
function E(e, t, n, r, i, a = 0) {
	e.beginPath();
	for (let i = 0; i < 10; i++) {
		let a = -Math.PI / 2 + i * Math.PI / 5, o = i % 2 ? r * .48 : r;
		e.lineTo(t + Math.cos(a) * o, n + Math.sin(a) * o);
	}
	e.closePath(), a && (e.lineJoin = "round", e.lineWidth = a * 2, e.strokeStyle = v, e.stroke()), e.fillStyle = i, e.fill();
}
function ne(e, t, n, r, i, a = 1, o = 0) {
	let s = n === "green" ? 190 : 192, c = n === "green" ? [47, 125] : [54, 132];
	e.save(), e.scale(i / 192, i / 192), e.rotate(o + Math.sin(r * 5) * .05), e.lineCap = "round";
	for (let i of [!0, !1]) {
		for (let t = 0; t < 2; t++) {
			let n = c[t] - s / 2 + 3, o = Math.sin(r * 11 + t * Math.PI) * 15 * a;
			C(e, [n, 84], [n, 104], [n + o, 124], i ? 54 : 15, i ? "#fff" : v);
		}
		i ? t.rim(e, n, -s / 2, -112) : t.part(e, n, -s / 2, -112);
	}
	e.restore();
}
// src/weblab-snake/render/body.ts
var D = 222, re = (e = D) => ({
	n: 0,
	x: new Float32Array(e),
	y: new Float32Array(e),
	size: new Float32Array(e)
});
function ie(e, t, n, r) {
	if (t.n < 2) return;
	e.lineCap = e.lineJoin = "round";
	let i = (n, r) => {
		e.beginPath(), e.moveTo(t.x[0], t.y[0]);
		let i = Math.max(1, t.n - 4);
		for (let n = 1; n <= i; n++) e.lineTo(t.x[n], t.y[n]);
		e.lineWidth = n, e.strokeStyle = r, e.stroke();
		for (let r = i + 1; r < t.n; r++) e.beginPath(), e.moveTo(t.x[r - 1], t.y[r - 1]), e.lineTo(t.x[r], t.y[r]), e.lineWidth = Math.max(.1, n * Math.min(1, t.size[r])), e.stroke();
	}, a = (n, r, i, a, o = 0, s = 0) => {
		e.beginPath();
		for (let a = n; a < t.n; a += r) {
			let n = Math.max(0, i * t.size[a]);
			e.moveTo(t.x[a] + o + n, t.y[a] + s), e.arc(t.x[a] + o, t.y[a] + s, n, 0, 7);
		}
		e.fillStyle = a, e.fill();
	};
	i(n * 1.72, "#fff"), a(1, 1, n * 1.13, "#fff"), i(n * 1.44, v), a(1, 1, n, v), i(n * 1.02, "#8fbdf2"), a(1, 1, n * .93, v), a(1, 2, n * .79, r ?? "#1677f2"), a(2, 2, n * .79, "#d3e2f7"), a(2, 2, n * .68, "#fff", -n * .06, -n * .08), a(1, 2, n * .17, "rgba(255,255,255,.75)", -n * .28, -n * .32);
}
// src/weblab-snake/render/items.ts
var O = 64;
function ae(e) {
	let t = () => {
		e.beginPath(), e.arc(0, 0, 14, -.12, Math.PI * 1.62), e.arc(6.5, -9.5, 4.6, Math.PI * 1.02, Math.PI * .42, !0), e.arc(11.5, -3.5, 3.6, Math.PI * .95, Math.PI * .3, !0), e.closePath();
	};
	e.lineJoin = "round", t(), e.strokeStyle = e.fillStyle = "#fff", e.lineWidth = 10, e.stroke(), t(), e.strokeStyle = v, e.lineWidth = 5, e.stroke(), e.fillStyle = "#f0ae5f", e.fill(), e.save(), t(), e.clip(), e.strokeStyle = "#d98b3a", e.lineWidth = 6, e.beginPath(), e.arc(-2, -3, 16, .2, 2.6), e.stroke(), e.restore(), e.fillStyle = "#5b2d14";
	for (let [t, n, r] of [
		[
			-6,
			-6,
			2.6
		],
		[
			-7,
			4,
			2.1
		],
		[
			1,
			1,
			2.8
		],
		[
			6,
			7,
			2.2
		],
		[
			-1,
			9,
			1.7
		],
		[
			0,
			-10,
			1.6
		]
	]) e.beginPath(), e.arc(t, n, r, 0, 7), e.fill();
}
function oe(e) {
	E(e, 0, 1, 17, "#fff", 5), e.strokeStyle = "#fff", e.lineWidth = 11, e.stroke(), E(e, 0, 1, 17, "#ffd34d", 2.8), e.save(), e.clip(), e.fillStyle = "#f5b422", e.beginPath(), e.ellipse(5, 13, 18, 9, -.5, 0, 7), e.fill(), e.restore(), e.fillStyle = "#fff", e.beginPath(), e.ellipse(-4, -4, 2.2, 3.6, .6, 0, 7), e.fill();
}
function se(e) {
	let t = e.createRadialGradient(0, 0, 4, 0, 0, O / 2);
	t.addColorStop(0, "rgba(255,255,255,.5)"), t.addColorStop(1, "rgba(255,255,255,0)"), e.fillStyle = t, e.fillRect(-32, -32, O, O);
}
// src/weblab-snake/render/particles.ts
var ce = 110, 
// src/weblab-snake/render/renderer.ts
k = 40, le = 62, ue = [
	"#f0ae5f",
	"#d98b3a",
	"#5b2d14"
], de = [
	"#1677f2",
	"#6dc4fc",
	"#ffffff",
	"#7ad489",
	"#ff9eb0",
	"#ffd34d"
], A = {
	star: "#ffd34d",
	green: "#7ad489",
	blue: "#6dc4fc"
}, et = (e, t) => ({
	v: 0,
	speed: 0,
	step(n, r) {
		this.speed += ((n - this.v) * e - this.speed * t) * r, this.v += this.speed * r;
	}
}), tt = (e, t, n, r) => e + (t - e) * (1 - Math.exp(-n * r)), nt = [
	[
		.06,
		.2,
		1.1,
		"M-26-20H26V20H-26ZM-26-8H26"
	],
	[
		.93,
		.13,
		1,
		"M-18-14L-32 0L-18 14M18-14L32 0L18 14M6-20L-6 20"
	],
	[
		.1,
		.83,
		1.2,
		"M-8-26H8M-5-26V-8L-22 20Q-24 26-17 26H17Q24 26 22 20L5-8V-26M-15 10H15"
	],
	[
		.9,
		.62,
		1.1,
		"M-4-4m-16 0a16 16 0 1 0 32 0a16 16 0 1 0-32 0M8 8L24 24"
	],
	[
		.5,
		.05,
		.8,
		"M-14-22Q-24-22-22-8Q-22 0-30 0Q-22 0-22 8Q-24 22-14 22M14-22Q24-22 22-8Q22 0 30 0Q22 0 22 8Q24 22 14 22"
	],
	[
		.62,
		.95,
		.9,
		"M-26-20H26V20H-26ZM-26-8H26"
	],
	[
		.3,
		.52,
		.9,
		"M-18-14L-32 0L-18 14M18-14L32 0L18 14M6-20L-6 20"
	]
], j = {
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
// src/weblab-snake/assets/mascots.webp?inline
M = "data:image/webp;base64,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", 
// src/weblab-snake/render/sprites.ts
N = 26, P = (e, t) => Object.assign(document.createElement("canvas"), {
	width: Math.ceil(e),
	height: Math.ceil(t)
}), F = [
	"body",
	"hand",
	"footL",
	"footR",
	"green",
	"blue"
];
async function I() {
	let e = new Image();
	e.src = M, await e.decode();
	let t = [], n = e;
	for (let r = 1; r >= .25; r /= 2) {
		let i = P(e.width * r, e.height * r), a = i.getContext("2d");
		a.imageSmoothingQuality = "high", a.drawImage(n, 0, 0, i.width, i.height), t.push({
			c: i,
			k: r
		}), n = i;
	}
	let r = /* @__PURE__ */ new Map();
	for (let e of F) {
		let n = j[e], i = P((n.w + 56) * .5, (n.h + 56) * .5), a = i.getContext("2d");
		a.scale(.5, .5);
		for (let e = 0; e < 28; e++) {
			let r = e / 28 * Math.PI * 2;
			a.drawImage(t[1].c, n.x / 2, n.y / 2, n.w / 2, n.h / 2, 28 + Math.cos(r) * N, 28 + Math.sin(r) * N, n.w, n.h);
		}
		a.globalCompositeOperation = "source-in", a.fillStyle = "#fff", a.fillRect(0, 0, i.width / .5, i.height / .5), r.set(e, i);
	}
	let i = t[0];
	return {
		setScale(e) {
			i = t[e > .5 ? 0 : e > .25 ? 1 : 2];
		},
		part(e, t, n = j[t].ox, r = j[t].oy, a = 1) {
			let o = j[t], s = i.k;
			e.drawImage(i.c, o.x * s, o.y * s, o.w * s, o.h * s, n, r, o.w * a, o.h * a);
		},
		rim(e, t, n = j[t].ox, i = j[t].oy) {
			let a = j[t];
			e.drawImage(r.get(t), n - 28, i - 28, a.w + 56, a.h + 56);
		}
	};
}
// src/weblab-snake/sounds.ts
var L = (e, t, n, r, i = .18) => e.tones(t.map((e, t) => ({
	type: "triangle",
	from: e,
	at: t * n,
	length: r,
	volume: i
}))), R = [
	523,
	587,
	659,
	784,
	880
], 
// src/weblab-snake/style.css?inline
rt = ":host{contain:layout paint style;width:100%;height:100%;display:block;position:relative}*{box-sizing:border-box;margin:0}[hidden]{display:none!important}.game{--ink:#0b1533;--line:#0b0c16;--accent:#1677f2;--sky:#6dc4fc;color:var(--ink);-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none;background:#0a1330;outline:none;font:500 16px/1.4 Inter Tight Variable,Inter Tight,Segoe UI,system-ui,sans-serif;position:absolute;inset:0;overflow:hidden;container:game/size}.stage{opacity:0;width:100%;height:100%;transition:opacity .35s;display:block;position:absolute;inset:0}.loaded .stage{opacity:1}.playing,.pad{touch-action:none;overscroll-behavior:contain}button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;background:0 0;border:0}:focus-visible{outline-offset:2px;box-shadow:0 0 0 7px var(--line);outline:3px solid #fff}.btn{border:3px solid var(--line);min-height:48px;box-shadow:0 5px 0 var(--line);background:#fff;padding:10px 22px;font-weight:700;line-height:1.1;transition:transform .12s,box-shadow .12s,background-color .15s,color .15s}.btn:hover{box-shadow:0 7px 0 var(--line);background:#e4f0ff;transform:translateY(-2px)}.btn:active{box-shadow:0 0 0 var(--line);transform:translateY(5px)}.main{color:var(--line);background:#ffd34d;justify-content:center;align-items:center;gap:12px;min-height:60px;padding:12px 34px;font-size:22px;font-weight:800;display:inline-flex}.main:hover{background:#ffe07e}.main svg{width:20px;height:20px;transition:transform .2s}.main:hover svg{transform:translate(4px)}.icon{width:46px;height:46px;min-height:0;box-shadow:0 3px 0 var(--line);flex:none;place-items:center;padding:0;display:grid}.icon:hover{box-shadow:0 5px 0 var(--line)}.icon:active{box-shadow:none;transform:translateY(3px)}.icon svg{width:22px;height:22px}.bar{pointer-events:none;z-index:3;align-items:flex-start;gap:10px;padding:14px;display:flex;position:absolute;inset:0 0 auto}.bar>*{pointer-events:auto}.lang{border:3px solid var(--line);box-shadow:0 3px 0 var(--line);background:#fff;display:flex}.lang button{min-width:42px;height:40px;font-size:14px;font-weight:700}.lang button:hover{background:#e4f0ff}.lang [aria-pressed=true]{background:var(--ink);color:#fff}.outlined{paint-order:stroke fill;-webkit-text-stroke:6px var(--line);stroke-linejoin:round}.hud{z-index:1;color:#fff;font-variant-numeric:tabular-nums;pointer-events:none;right:calc(100% - var(--bx) + 28px);top:calc(var(--by) + 2px);text-align:right;-webkit-text-stroke-width:5px;justify-items:end;gap:22px;font-weight:800;line-height:1;display:grid;position:absolute}.hud .name{color:#a9d4ff;margin-bottom:5px;font-size:15px;display:block}.stat b{font-size:27px}.points{--size:54px;font-size:min(var(--size), calc((var(--bx) - 46px) / var(--digits,3) / .6));letter-spacing:-.02em;-webkit-text-stroke-width:9px;transform-origin:100%;transition:color .2s;display:block}.points.gold{color:#ffd34d}.points.double{color:#8be69a}.points.pop{animation:.35s pop}.pips{justify-content:flex-end;gap:4px;margin-top:8px;display:flex}.pips i{border:2px solid var(--line);background:#33406b;width:13px;height:9px;transition:background-color .3s}.pips .on{background:var(--sky)}.tools{z-index:3;left:calc(var(--bx) + var(--bw) + 26px);top:calc(var(--by) - 6px);flex-wrap:wrap;gap:12px;max-width:104px;display:flex;position:absolute;right:4px}.pad{z-index:3;left:calc(var(--bx) + var(--bw) + 18px);grid:1fr 1fr/repeat(3,1fr);gap:7px;max-width:250px;height:min(190px,46cqh);display:grid;position:absolute;bottom:max(16px,7cqh);right:8px}.pad button{pointer-events:none;color:#fff;box-shadow:0 0 0 3px var(--line), 0 6px 0 var(--line);background:#1677f280;border:3px solid #fff;place-items:center;transition:transform 60ms,box-shadow 60ms,background-color 60ms;display:grid}.pad svg{fill:currentColor;stroke:currentColor;stroke-width:2.5px;stroke-linejoin:round;width:min(34px,60%)}.pad .up{grid-area:1/2}.pad .down{grid-area:2/2}.pad .left{grid-area:1/1/3/2}.pad .right{grid-area:1/3/3/4}.pad .held{box-shadow:0 0 0 3px var(--line), 0 2px 0 var(--line);background:#1677f2;transform:translateY(4px)}.toast,.count{left:calc(var(--bx) + var(--bw) / 2);color:#fff;text-align:center;pointer-events:none;z-index:2;font-weight:800;position:absolute;translate:-50%}.toast{top:calc(var(--by) + var(--bh) * .07);white-space:nowrap;opacity:0;-webkit-text-stroke-width:9px;font-size:clamp(26px,6cqmin,46px);line-height:1.05}.toast[data-tone=gold]{color:#ffd34d}.toast.show{animation:1.5s both toast}.count{top:calc(var(--by) + var(--bh) * .16);-webkit-text-stroke-width:12px;line-height:1}.count b{-webkit-text-stroke-width:8px;font-size:clamp(26px,6cqmin,44px);animation:.4s pop;display:block}.count span{margin-top:8px;font-size:clamp(76px,19cqmin,132px);animation:.45s pop;display:block}.screen{z-index:4;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .28s,visibility 0s .28s;display:flex;position:absolute;inset:0}.start{z-index:2}.screen.on{opacity:1;visibility:visible;transition:opacity .28s}.screen.on>*{pointer-events:auto}.start{align-items:center;padding:70px 6cqw 40px}.start>div{width:46cqw;max-width:600px;transition:transform .35s cubic-bezier(.2,.8,.2,1);transform:translate(-60px)}.start.on>div{transform:none}h1{letter-spacing:-.035em;color:#fff;-webkit-text-stroke-width:clamp(9px, 1.7cqw, 18px);filter:drop-shadow(0 6px 0 var(--line));font-size:clamp(46px,11.5cqw,128px);font-weight:800;line-height:.88}h1 span{display:block}h1 em{color:var(--sky);font-style:normal}.tag{color:#fff;max-width:22em;margin:22px 0 20px;font-size:clamp(16px,2.1cqw,20px);font-weight:600}.go{flex-wrap:wrap;align-items:center;gap:20px;display:flex}.bestline{color:#fff;font-variant-numeric:tabular-nums;-webkit-text-stroke-width:5px;font-size:20px;font-weight:800}.keys{color:#fff;flex-wrap:wrap;align-items:center;gap:8px 18px;margin-top:24px;padding:0;font-size:15px;font-weight:600;list-style:none;display:flex}.keys li{align-items:center;gap:6px;display:flex}kbd{font:inherit;text-align:center;min-width:28px;color:var(--ink);border:2px solid var(--line);box-shadow:0 2px 0 var(--line);background:#fff;padding:3px 7px;font-size:13px;font-weight:700}.game:not(.touch) .forTouch,.touch .forKeys{display:none!important}.mini{align-items:center;gap:8px;min-height:44px;padding:0;font-weight:600;display:flex}.shade{background:#050d248c;justify-content:center;align-items:center}.card{border:4px solid var(--line);box-shadow:0 9px 0 var(--line);text-align:center;background:#fff;width:min(390px,100cqw - 32px);max-height:calc(100cqh - 24px);padding:26px 30px 30px;transition:transform .38s cubic-bezier(.2,1.35,.4,1);overflow:auto;transform:translateY(40px)scale(.94)}.on>.card{transform:none}.card h2{letter-spacing:-.025em;font-size:34px;font-weight:800;line-height:1.05}.portrait{width:180px;height:150px;margin:-8px auto 4px;display:block}.actions{gap:14px;margin-top:22px;display:grid}.pair{gap:12px;display:flex}.pair>*{flex:1;padding-inline:10px}.final{letter-spacing:-.03em;font-variant-numeric:tabular-nums;color:var(--accent);margin-top:8px;font-size:72px;font-weight:800;line-height:1}.isRecord .final{animation:1s 3 glow}.sub{color:#5a6480;font-weight:600}.sub b{color:var(--ink);font-variant-numeric:tabular-nums}.dot{vertical-align:middle;background:#b4bfd6;width:5px;height:5px;margin:0 10px;display:inline-block}.badge{border:3px solid var(--line);background:#ffd34d;margin-top:10px;padding:6px 14px;font-weight:800;animation:.6s pop;display:inline-block}.over{background:linear-gradient(#050d244d,#050d248c)}.switches{gap:8px;margin-top:18px;display:grid}.switches button{background:#eef4fc;justify-content:space-between;align-items:center;min-height:48px;padding:6px 12px;font-weight:700;display:flex}.switches button:hover{background:#dfebfb}[role=switch] i{border:2px solid var(--line);color:#5a6480;text-align:center;background:#fff;min-width:74px;padding:4px 10px;font-size:14px;font-style:normal;font-weight:700}[role=switch][aria-checked=true] i{background:var(--accent);color:#fff}.card :focus-visible{outline-color:var(--accent);box-shadow:none;outline-offset:3px}.sr{clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}@keyframes pop{0%{transform:scale(.6)}45%{transform:scale(1.28)}to{transform:scale(1)}}@keyframes glow{50%{transform:scale(1.12)}}@keyframes toast{0%{opacity:0;transform:scale(.5)}14%{opacity:1;transform:scale(1.12)}24%,70%{opacity:1;transform:scale(1)}to{opacity:0;transform:translateY(-24px)}}.tall>*{--hw:max(var(--bw) + 12px, min(100cqw - 24px, 310px))}.tall .hud{left:calc((100cqw - var(--hw)) / 2);width:var(--hw);right:auto;top:calc(var(--by) - 90px);text-align:left;grid-template-columns:repeat(3,auto);justify-content:space-between;justify-items:start;gap:6px 10px}.tall .score{grid-column:1/-1}.tall .score .name,.tall .pips{display:none}.tall .points{font-size:min(44px, calc((var(--hw) - 128px) / var(--digits,3) / .6));-webkit-text-stroke-width:8px;transform-origin:0}.tall .stat{white-space:nowrap;font-size:15px}.tall .stat .name{margin:0 5px 0 0;font-size:14px;display:inline}.tall .stat b{font-size:17px}.tall .tools{left:auto;right:calc((100cqw - var(--hw)) / 2);top:calc(var(--by) - 92px);flex-flow:row-reverse;gap:10px;max-width:none}.tall .pad{width:min(380px,100cqw - 28px);max-width:none;height:clamp(108px,18cqh,158px);left:50%;right:auto;bottom:calc((100cqh - var(--by) - var(--bh) - clamp(108px, 18cqh, 158px)) / 2);translate:-50%}.tall .start{padding:0}.tall .start>div{text-align:center;width:auto;max-width:none;position:absolute;inset:0;transform:none}.tall h1{font-size:clamp(40px,min(19cqw,11.5cqh),120px);position:absolute;inset:78px 0 auto}.tall .tag{display:none}.tall .go{flex-direction:column;gap:clamp(10px,2cqh,18px);position:absolute;inset:70cqh 16px auto}.tall .go .main{min-width:min(280px,80cqw)}.tall .keys{justify-content:center;gap:4px 18px;margin:0;position:absolute;inset:auto 12px max(12px,2.5cqh)}@container game (height<620px){.tall h1{font-size:min(14cqw,11cqh);top:66px}.tall h1 span{display:inline}.tall .go{flex-flow:row;justify-content:center;top:66cqh}.tall .go .main{min-width:0;min-height:52px}.card{padding:14px 20px 20px}.portrait{width:132px;height:110px;margin:-6px auto 0}.card h2{font-size:28px}.final{margin-top:4px;font-size:50px}.badge{margin-top:6px;padding:3px 12px}.switches{margin-top:12px}.actions{gap:12px;margin-top:14px}}@container game (width<385px){.tall .stat .name{font-size:13px}.tall .stat b{font-size:15px}}@container game (aspect-ratio>=1.15) and (height<460px){.bar{padding:10px}.start{padding:62px 4cqw 10px}.start>div{width:50cqw}h1{white-space:nowrap;font-size:min(8.4cqw,22cqh)}h1 span{display:inline}.tag{margin:12px 0;font-size:15px;line-height:1.25}.keys{gap:4px 12px;margin-top:12px;font-size:14px}.main{min-height:50px;padding:8px 26px;font-size:19px}.hud{right:calc(100% - var(--bx) + 20px);gap:14px}.hud .name{margin-bottom:2px;font-size:13px}.points{--size:36px;-webkit-text-stroke-width:7px}.stat b{font-size:20px}.pips{display:none}.tools{left:calc(var(--bx) + var(--bw) + 20px);gap:10px}.card{width:min(540px,100cqw - 24px);padding:14px 22px 20px}.card h2{font-size:26px}.over .card{grid-template-columns:auto 1fr;align-items:center;column-gap:14px;display:grid}.over .actions{grid-column:1/-1}.portrait{width:156px;height:130px;margin:0}.final{margin-top:2px;font-size:46px}.badge{margin-top:4px;padding:3px 12px}.switches{grid-auto-columns:1fr;grid-auto-flow:column;margin-top:12px}.switches i{min-width:0}.actions{gap:12px;margin-top:12px}}@container game (aspect-ratio>=1.15) and (height<380px){.tag{display:none}.go{margin-top:14px}.card{padding:10px 18px 16px}.card .btn{min-height:42px}.portrait{width:132px;height:110px}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition-duration:.01ms!important}.points.pop,.isRecord .final{animation:none}}", 
// src/weblab-snake/ui.ts
e = (e, t = !1) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="${t ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`, B = {
	play: e("<path d=\"M7 4l13 8-13 8z\"/>", !0),
	pause: e("<path d=\"M8 5v14M16 5v14\" stroke-width=\"5\"/>"),
	back: e("<path d=\"M19 12H5M11 5l-7 7 7 7\"/>"),
	sound: e("<path d=\"M4 9.5v5h4l5 4.5V5L8 9.5z\"/><path d=\"M16.5 9a4.5 4.5 0 010 6M19 6.5a8 8 0 010 11\"/>"),
	mute: e("<path d=\"M4 9.5v5h4l5 4.5V5L8 9.5z\"/><path d=\"M17 9.5l5 5M22 9.5l-5 5\"/>")
}, t = (e, t) => `<button data-label="${e}" class="${e}" tabindex="-1"><svg viewBox="0 0 24 24" aria-hidden="true"><path transform="rotate(${t} 12 12)" d="M12 5.500l8 11H4z"/></svg></button>`, H = `
<div class="game" tabindex="-1" role="application">
  <canvas class="stage" aria-hidden="true"></canvas>
  <div class="bar" data-id="bar">
    <button class="btn icon" data-id="exit" data-label="games">${B.back}</button>
    <button class="btn icon" data-id="sound"></button>
    <div class="lang" data-id="lang"><button data-lang="sq" lang="sq">SQ</button><button data-lang="en" lang="en">EN</button></div>
  </div>
  <div class="hud outlined" data-id="hud" hidden>
    <div class="score"><span class="name" data-text="score"></span><b class="points" data-id="points">0</b></div>
    <div class="stat"><span class="name" data-text="best"></span><b data-id="hi">0</b></div>
    <div class="stat"><span class="name" data-text="level"></span><b data-id="level">1</b><i class="pips" aria-hidden="true">${"<i></i>".repeat(c.length)}</i></div>
    <div class="stat"><span class="name" data-text="length"></span><b data-id="length">3</b></div>
  </div>
  <div class="tools" data-id="tools" hidden>
    <button class="btn icon" data-id="pause" data-label="pause">${B.pause}</button>
    <button class="btn icon" data-id="sound3"></button>
  </div>
  <div class="pad" data-id="padKeys" hidden>${t("up", 0)}${t("right", 90)}${t("down", 180)}${t("left", 270)}</div>
  <div class="toast outlined" data-id="toast"></div>
  <div class="count outlined" data-id="count" hidden><b></b><span></span></div>

  <section class="screen start" data-id="start"><div>
    <h1 class="outlined" aria-label="WebLab Snake"><span>Web<em>Lab</em></span> <span>Snake</span></h1>
    <p class="tag" data-text="tagline"></p>
    <div class="go">
      <button class="btn main" data-id="play"><span data-text="play"></span>${B.play}</button>
      <p class="bestline outlined" data-id="startBest" hidden><span data-text="best"></span> <span data-id="startBestValue"></span></p>
    </div>
    <ul class="keys">
      <li class="forKeys"><kbd>←↑↓→</kbd><kbd>WASD</kbd> <span data-text="move"></span></li>
      <li class="forKeys"><kbd>Space</kbd> <span data-text="pause"></span></li>
      <li class="forTouch"><kbd data-text="swipe"></kbd> <span data-text="move"></span></li>
      <li class="forTouch"><button class="mini" data-id="pad" role="switch"><span data-text="pad"></span><i></i></button></li>
    </ul>
  </div></section>

  <section class="screen shade" data-id="paused"><div class="card" role="dialog" data-label="paused">
    <h2 data-text="paused"></h2>
    <div class="switches">
      <button data-id="sound2" role="switch"><span data-text="sound"></span><i></i></button>
      <button class="forTouch" data-id="pad2" role="switch"><span data-text="pad"></span><i></i></button>
    </div>
    <div class="actions">
      <button class="btn main" data-id="resume"><span data-text="resume"></span>${B.play}</button>
      <div class="pair"><button class="btn" data-id="restart" data-text="restart"></button><button class="btn" data-id="exit2" data-text="games"></button></div>
    </div>
  </div></section>

  <section class="screen shade over" data-id="over"><div class="card" role="dialog" data-label="over">
    <canvas class="portrait" aria-hidden="true"></canvas>
    <div class="result">
      <h2 data-id="overTitle"></h2>
      <p class="badge" data-id="badge" data-text="record" hidden></p>
      <p class="final" data-id="final">0</p>
      <p class="sub"><span data-text="best"></span> <b data-id="finalBest">0</b><span class="dot"></span><span data-text="length"></span> <b data-id="finalLength">0</b></p>
    </div>
    <div class="actions">
      <button class="btn main" data-id="again"><span data-text="again"></span>${B.play}</button>
      <div class="pair"><button class="btn" data-id="share" data-text="share"></button><button class="btn" data-id="exit3" data-text="games"></button></div>
    </div>
  </div></section>
  <p class="sr" role="status" data-id="live"></p>
</div>`, U = [
	"start",
	"paused",
	"over"
], W = [
	"pause",
	"play",
	"resume",
	"restart",
	"again",
	"share",
	"sound",
	"pad"
], 
// src/weblab-snake/index.ts
it = 1 / 60, at = .55, G = 1.05, K = 450, n = (e, t = {}) => {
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
	})("weblab-snake"), i = (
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
	})(), a = ((e) => ({
		button: () => e.tones([{
			type: "triangle",
			from: 520,
			to: 780,
			length: .08,
			volume: .2
		}]),
		count: () => e.tones([{
			from: 440,
			length: .09,
			volume: .16
		}]),
		go: () => e.tones([{
			from: 880,
			length: .2,
			volume: .18
		}]),
		eat: (t) => {
			let n = R[t - 1];
			e.noise(.06, 3200, .12), e.tones([{
				from: n * .75,
				to: n,
				length: .07,
				volume: .2
			}, {
				type: "triangle",
				from: n * 1.5,
				at: .06,
				length: .12,
				volume: .14
			}]);
		},
		star: () => L(e, [
			784,
			988,
			1175,
			1568
		], .05, .18),
		double: () => L(e, [
			523,
			659,
			784,
			1047
		], .06, .18),
		slow: () => e.tones([{
			from: 880,
			to: 330,
			length: .45,
			volume: .16
		}, {
			type: "triangle",
			from: 440,
			to: 220,
			at: .1,
			length: .5,
			volume: .12
		}]),
		missed: () => e.tones([{
			from: 420,
			to: 260,
			length: .12,
			volume: .08
		}]),
		level: () => L(e, [
			659,
			880,
			1319
		], .08, .2),
		crash: () => {
			e.noise(.25, 1500, .35), e.tones([
				{
					type: "sawtooth",
					from: 300,
					to: 60,
					length: .35,
					volume: .14
				},
				{
					type: "triangle",
					from: 392,
					at: .35,
					length: .16,
					volume: .13
				},
				{
					type: "triangle",
					from: 294,
					to: 262,
					at: .52,
					length: .35,
					volume: .13
				}
			]);
		},
		record: () => L(e, [
			523,
			659,
			784,
			1047,
			784,
			1047,
			1319
		], .1, .3, .2)
	}))(i), o = _(), c = matchMedia("(prefers-reduced-motion: reduce)").matches, l = document.createElement("div");
	l.style.cssText = "display:block;position:relative;width:100%;height:100%", e.append(l);
	let u = "ready", d = t.locale ?? (/^en/i.test(document.documentElement.lang) ? "en" : "sq"), p = n.getNumber("best"), g = p, y = n.get("muted") !== "0", b = n.get("pad") === "1", x = null, S = !1, C = !1, w = !0, T = 0, D = 0, j = 0, M = 0, N = function(e, t) {
		let n = e.attachShadow({ mode: "open" });
		n.innerHTML = `<style>${rt}</style>${H}`;
		let r = (e) => n.querySelector(`[data-id="${e}"]`), i = n.querySelector(".game"), a = n.querySelector(".stage"), o = n.querySelector(".portrait"), s = r("points"), c = [...n.querySelectorAll(".pips i")], l, u = {
			sound: !1,
			pad: !1
		}, d = "start", f = 0, p = 0, m = 0, h = 0, g = (e, n) => r(e).addEventListener("click", () => t.onAction(n));
		for (let e of [
			"exit",
			"exit2",
			"exit3"
		]) r(e).hidden = !t.canExit, g(e, "exit");
		for (let e of W) g(e, e);
		g("sound2", "sound"), g("sound3", "sound"), g("pad2", "pad"), r("lang").hidden = !t.languageSwitch, r("lang").addEventListener("click", (e) => {
			let n = e.target.dataset.lang;
			n && t.onLocale(n);
		});
		let _ = (e) => {
			i.classList.contains("touch") !== e && (i.classList.toggle("touch", e), v(), t.onTouch());
		}, v = () => {
			r("padKeys").hidden = !(x.padVisible && d === null);
		};
		function y() {
			for (let e of ["sound", "sound3"]) {
				let t = r(e);
				t.innerHTML = u.sound ? B.sound : B.mute, t.title = u.sound ? l.soundOff : l.soundOn, t.setAttribute("aria-label", t.title);
			}
			for (let [e, t] of [
				["sound2", u.sound],
				["pad", u.pad],
				["pad2", u.pad]
			]) r(e).setAttribute("aria-checked", String(t)), r(e).querySelector("i").textContent = t ? l.on : l.off;
		}
		let b = (e, t) => {
			e.classList.remove(t), e.offsetWidth, e.classList.add(t);
		}, x = {
			game: i,
			canvas: a,
			portrait: o,
			pad: r("padKeys"),
			get padVisible() {
				return u.pad && i.classList.contains("touch");
			},
			setTexts(e, t) {
				l = e, i.lang = t, i.setAttribute("aria-label", l.gameLabel), n.querySelectorAll("[data-text]").forEach((e) => e.textContent = l[e.dataset.text]), n.querySelectorAll("[data-label]").forEach((e) => {
					e.setAttribute("aria-label", l[e.dataset.label]), e.classList.contains("btn") && (e.title = l[e.dataset.label]);
				}), n.querySelectorAll("[data-lang]").forEach((e) => e.setAttribute("aria-pressed", String(e.dataset.lang === t))), y();
			},
			setSwitch(e, t) {
				u[e] = t, y(), v();
			},
			setLayout(e) {
				i.classList.toggle("tall", e.tall);
				for (let t of [
					"x",
					"y",
					"w",
					"h"
				]) i.style.setProperty(`--b${t}`, `${e[t]}px`);
			},
			show(e) {
				d = e;
				for (let t of U) r(t).classList.toggle("on", t === e);
				i.classList.toggle("playing", e === null), r("tools").hidden = e !== null, r("hud").hidden = e === "start", r("bar").hidden = e !== "start", v(), e === null && cancelAnimationFrame(h);
			},
			setBest(e) {
				r("hi").textContent = r("startBestValue").textContent = String(e), r("startBest").hidden = e === 0;
			},
			resetHud() {
				f = 0, s.textContent = "0", s.classList.remove("gold", "pop"), r("toast").classList.remove("show");
			},
			hud(e, t, n, i) {
				e !== f && (f += Math.ceil((e - f) * .18), s.style.setProperty("--digits", String(Math.max(3, String(e).length))), s.textContent = String(f)), t !== p && (p = t, r("level").textContent = String(t), c.forEach((e, n) => e.classList.toggle("on", n < t))), n !== m && (r("length").textContent = String(m = n)), s.classList.contains("double") !== i && s.classList.toggle("double", i);
			},
			popScore: () => b(s, "pop"),
			goldScore: () => s.classList.add("gold"),
			toast(e, t = "normal") {
				r("toast").textContent = e, r("toast").dataset.tone = t, b(r("toast"), "show"), r("live").textContent = e;
			},
			count(e) {
				if (r("count").hidden = e === 0, !e) return;
				r("count").children[0].textContent = l.ready;
				let t = Object.assign(document.createElement("span"), { textContent: String(e) });
				r("count").children[1].replaceWith(t);
			},
			gameOver(e, t, n, i, a) {
				let o = a ? l.perfect : l.over;
				r("over").classList.toggle("isRecord", i), r("overTitle").textContent = o, r("badge").hidden = !i, r("finalBest").textContent = String(t), r("finalLength").textContent = String(n), r("share").textContent = l.share, r("live").textContent = `${o}. ${l.score}: ${e}. ${i ? l.record : `${l.best}: ${t}`}`, x.show("over"), function(e) {
					cancelAnimationFrame(h);
					let t = performance.now(), n = (i) => {
						let a = Math.min(1, Math.max(0, (i - t) / 700));
						r("final").textContent = String(Math.round(e * (1 - (1 - a) ** 3))), a < 1 && (h = requestAnimationFrame(n));
					};
					h = requestAnimationFrame(n);
				}(e);
			},
			shared: () => {
				r("share").textContent = l.copied;
			},
			focus: (e) => (e ? r(e) : i).focus({ preventScroll: !0 }),
			destroy() {
				cancelAnimationFrame(h), n.replaceChildren();
			}
		};
		return _(matchMedia("(hover: none), (pointer: coarse)").matches), i.addEventListener("pointerdown", (e) => _(e.pointerType === "touch"), !0), x;
	}(l, {
		canExit: !!(t.onExit || t.gamesUrl),
		languageSwitch: t.languageSwitch ?? !1,
		onLocale(e) {
			d = e, P();
		},
		onTouch: () => $(!0),
		onAction(e) {
			if (e === "sound") return sn.setMuted(!y);
			e === "again" && performance.now() - j < K || (F(), a.button(), e === "exit" ? (Z(), t.onExit ? t.onExit() : t.gamesUrl && location.assign(t.gamesUrl)) : e === "pause" ? X() : e === "resume" ? st() : e === "share" ? ct() : e === "pad" ? (b = !b, n.set("pad", b ? "1" : "0"), N.setSwitch("pad", b), $(!0)) : Y());
		}
	});
	function P() {
		N.setTexts(z[d], d), x?.setLabels(z[d]);
	}
	function F() {
		y || i.unlock();
	}
	function J(e) {
		e === "playing" && (M = performance.now()), e !== u && (u = e, t.onStateChange?.(e));
	}
	function Y() {
		S || (x ? (Z(), g = p, o.reset(r(l.clientWidth, l.clientHeight), p), D = 0, N.resetHud(), N.show(null), $(!0), x.start(), N.focus(null), ot(), J("playing"), Q()) : C = !0);
	}
	function ot() {
		T = 3, N.count(3), a.count();
	}
	function X() {
		if (u !== "playing" || o.dead || o.full) return;
		let t = document.activeElement === l || e.getRootNode().activeElement === l;
		T = 0, N.count(0), Z(), J("paused"), N.show("paused"), t && N.focus("resume"), Q(), i.suspend();
	}
	function st() {
		u === "paused" && (F(), N.show(null), N.focus(null), ot(), J("playing"), Q());
	}
	function Z() {
		u === "ready" || o.score <= p || (p = Math.max(o.score, n.getNumber("best")), n.set("best", String(p)), N.setBest(p));
	}
	async function ct() {
		let e = z[d].shareText(o.score), n = t.shareUrl ?? location.href.split("#")[0];
		try {
			navigator.share && matchMedia("(pointer: coarse)").matches ? await navigator.share({
				title: "WebLab Snake",
				text: e,
				url: n
			}) : (await navigator.clipboard.writeText(`${e} ${n}`), N.shared());
		} catch {}
	}
	function lt(e) {
		switch (x.onEvent(e), e.type) {
			case "food": return a.eat(e.combo), N.popScore();
			case "extra": return a[e.kind === "star" ? "star" : e.kind === "green" ? "double" : "slow"](), N.popScore();
			case "missed": return a.missed();
			case "level": return a.level(), N.toast(`${z[d].level} ${e.level}`);
			case "record": return N.goldScore(), N.toast(z[d].recordLive, "gold");
			case "crash":
				a.crash(), D = G;
				return;
			case "full": D = G;
		}
	}
	let ut = (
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
		if (x) {
			if (u === "playing") {
				if (T > 0) {
					let t = Math.ceil(T);
					T = Math.max(0, T - e / at);
					let n = Math.ceil(T);
					n !== t && (N.count(n), n ? a.count() : (a.go(), N.toast(z[d].go)));
				} else {
					let t = Math.max(1, Math.ceil(e / it - .1));
					for (let n = 0; n < t; n++) o.step(e / t);
					for (let e of o.events) lt(e);
					o.events.length = 0;
				}
				N.hud(o.score, o.level, o.body.length, o.double > 0);
			}
			x.step(e), x.draw(), D > 0 && (D -= e) <= 0 && function() {
				let e = o.score, n = e > g;
				Z(), n && (x.celebrate(), a.record()), j = performance.now(), J("over"), N.gameOver(e, p, o.body.length, n, o.full), N.focus("again"), t.onGameOver?.({
					score: e,
					best: p,
					isRecord: n
				});
			}();
		}
	});
	function Q() {
		ut.set(!S && x !== null && w && !document.hidden && u !== "paused");
	}
	let dt = function(e, t, n) {
		let r = new AbortController(), { signal: i } = r, a = (e) => {
			let t = e.composedPath()[0];
			return t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
		};
		window.addEventListener("keydown", (e) => {
			if (e.ctrlKey || e.metaKey || e.altKey || a(e) || !n.capturing()) return;
			let t = V[e.code];
			t === void 0 ? (e.code === "Space" || e.code === "KeyP" || e.code === "Escape") && (e.preventDefault(), e.stopImmediatePropagation(), e.repeat || n.pause()) : (e.preventDefault(), e.repeat || n.steer(t));
		}, {
			signal: i,
			capture: !0
		}), window.addEventListener("keyup", (e) => {
			n.capturing() && e.code === "Space" && !a(e) && e.preventDefault();
		}, {
			signal: i,
			capture: !0
		});
		let o = -1, s = 0, c = 0;
		e.addEventListener("pointerdown", (t) => {
			if (n.capturing() && t.button === 0) {
				o = t.pointerId, s = t.clientX, c = t.clientY;
				try {
					e.setPointerCapture(o);
				} catch {}
			}
		}, { signal: i }), e.addEventListener("pointermove", (e) => {
			if (e.pointerId !== o || !n.capturing()) return;
			let t = e.clientX - s, r = e.clientY - c, i = Math.abs(t), a = Math.abs(r), l = Math.max(i, a);
			l < q || l < q * 2.5 && Math.min(i, a) > l * .75 || (n.steer(i > a ? t > 0 ? 1 : 3 : r > 0 ? 2 : 0), s = e.clientX, c = e.clientY);
		}, { signal: i });
		let l = (e) => {
			e.pointerId === o && (o = -1);
		};
		e.addEventListener("pointerup", l, { signal: i }), e.addEventListener("pointercancel", l, { signal: i });
		let u = [...t.children], d = -1, f = (e) => {
			let r = t.getBoundingClientRect(), i = (e.clientX - r.left) / r.width, a = (e.clientY - r.top) / r.height, o = i < 1 / 3 ? 3 : i > 2 / 3 ? 1 : a < .5 ? 0 : 2;
			u[o].classList.contains("held") || (u.forEach((e, t) => e.classList.toggle("held", t === o)), n.steer(o));
		}, p = (e) => {
			e.pointerId === d && (d = -1, u.forEach((e) => e.classList.remove("held")));
		};
		t.addEventListener("pointerdown", (e) => {
			if (n.capturing()) {
				d = e.pointerId;
				try {
					t.setPointerCapture(d);
				} catch {}
				u.forEach((e) => e.classList.remove("held")), f(e);
			}
		}, { signal: i }), t.addEventListener("pointermove", (e) => {
			e.pointerId === d && n.capturing() && f(e);
		}, { signal: i }), t.addEventListener("pointerup", p, { signal: i }), t.addEventListener("pointercancel", p, { signal: i }), t.addEventListener("lostpointercapture", p, { signal: i });
		let m = (e) => {
			n.capturing() && e.cancelable && e.preventDefault();
		};
		for (let n of [e, t]) n.addEventListener("touchstart", m, {
			signal: i,
			passive: !1
		}), n.addEventListener("touchmove", m, {
			signal: i,
			passive: !1
		}), n.addEventListener("contextmenu", m, { signal: i });
		return { destroy: () => r.abort() };
	}(N.canvas, N.pad, {
		capturing: () => u === "playing",
		steer: function(e) {
			F(), o.steer(e);
		},
		pause: X
	}), en = new AbortController(), { signal: tn } = en;
	N.game.addEventListener("keydown", (e) => {
		if (u === "playing") return;
		let t = e.target.tagName === "BUTTON", n = e.code === "Enter" || e.code === "NumpadEnter";
		if (e.repeat && (e.code === "Space" || n)) return e.preventDefault();
		if (u === "paused" && (e.code === "KeyP" || e.code === "Escape" || e.code === "Space" && !t)) e.preventDefault(), e.stopPropagation(), st();
		else if (!t && n && u !== "paused") {
			if (e.preventDefault(), e.stopPropagation(), u === "over" && performance.now() - j < K) return;
			F(), Y();
		}
	}, { signal: tn }), document.addEventListener("visibilitychange", () => {
		document.hidden && X(), Q();
	}, { signal: tn }), window.addEventListener("blur", X, { signal: tn }), window.addEventListener("pagehide", Z, { signal: tn });
	let nn = 0, rn = 0;
	function $(e = !1) {
		let { clientWidth: t, clientHeight: n } = l;
		x && t && n && (e || t !== nn || n !== rn) && (!e && u === "playing" && (r(t, n) !== r(nn, rn) || Math.abs(t - nn) > 80 || Math.abs(n - rn) > 160) && X(), nn = t, rn = n, u === "ready" && o.reset(r(t, n), p), N.setLayout(x.resize(t, n, N.padVisible)), x.draw());
	}
	let an = new ResizeObserver(() => $());
	an.observe(l);
	let on = new IntersectionObserver((e) => {
		let t = e[e.length - 1];
		w = t.isIntersecting, t.intersectionRatio < .35 && (t.time > M ? X() : (on.unobserve(l), on.observe(l))), Q();
	}, { threshold: [0, .35] });
	on.observe(l);
	let sn = {
		get state() {
			return u;
		},
		start: Y,
		pause: X,
		resume: st,
		setMuted(e) {
			S || (y = e, i.setMuted(e), n.set("muted", e ? "1" : "0"), N.setSwitch("sound", !e), F(), a.button());
		},
		destroy() {
			S || (Z(), S = !0, ut.set(!1), en.abort(), an.disconnect(), on.disconnect(), dt.destroy(), i.destroy(), x?.destroy(), N.destroy(), l.remove());
		}
	};
	return P(), i.setMuted(y), N.setSwitch("sound", !y), N.setSwitch("pad", b), N.setBest(p), N.show("start"), t.autoFocus && N.focus(null), I().then((e) => {
		S || (x = function(e, t, n, r, i) {
			let a = e.getContext("2d", { alpha: !1 }), o = t.getContext("2d"), c = nt.map(([e, t, n, r]) => ({
				x: e,
				y: t,
				size: n,
				path: new Path2D(r)
			})), l = function() {
				let e = Array.from({ length: ce }, () => ({
					kind: "crumb",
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
					}, n), t = (t + 1) % ce;
				}, r = (e, t) => e + Math.random() * (t - e);
				return {
					clear: () => e.forEach((e) => e.age = e.life = 0),
					burst(e, t, i, a, o, s = 1) {
						for (let c = 0; c < a; c++) {
							let l = c / a * 6.283 + r(-.3, .3), u = r(70, 170) * s;
							n({
								kind: e,
								x: t,
								y: i,
								vx: Math.cos(l) * u,
								vy: Math.sin(l) * u - 30,
								g: 260,
								life: r(.35, .65),
								size: r(2.2, 4.6),
								color: o[c % o.length]
							});
						}
					},
					rain(e, t, i, a, o) {
						for (let s = 0; s < a; s++) n({
							kind: "confetti",
							x: e + r(0, t),
							y: i - r(0, 260),
							vx: r(-30, 30),
							vy: r(90, 190),
							g: 60,
							life: r(2.4, 3.8),
							size: r(5, 9),
							color: o[s % o.length],
							spin: r(-7, 7)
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
					text: (e, t, r, i = "#fff", a = 24, o = .9) => n({
						kind: "text",
						x: e,
						y: t,
						text: r,
						color: i,
						size: a,
						vy: -46,
						life: o
					}),
					step(t) {
						for (let n of e) n.age >= n.life || (n.age += t, n.vy += n.g * t, n.x += n.vx * t, n.y += n.vy * t);
					},
					draw(t) {
						for (let n of e) {
							if (n.age >= n.life) continue;
							let e = n.age / n.life;
							t.globalAlpha = Math.min(1, (1 - e) * 2.2), t.fillStyle = t.strokeStyle = n.color, n.kind === "star" ? E(t, n.x, n.y, n.size * 1.4, n.color, 1.6) : n.kind === "text" ? (t.font = `800 ${n.size}px "Inter Tight Variable","Inter Tight",system-ui,sans-serif`, t.textAlign = "center", t.lineJoin = "round", t.lineWidth = n.size * .28, t.strokeStyle = "#0b0c16", t.strokeText(n.text, n.x, n.y), t.fillText(n.text, n.x, n.y)) : n.kind === "confetti" ? (t.save(), t.translate(n.x, n.y), t.rotate(n.spin * n.age), t.scale(1, Math.cos(n.spin * n.age * 1.3)), t.fillRect(-n.size, -n.size / 2, n.size * 2, n.size), t.restore()) : (t.beginPath(), t.arc(n.x, n.y, n.size * (n.kind === "ring" ? .3 + .7 * Math.sqrt(e) : 1 - e * .5), 0, 7), n.kind === "ring" ? (t.lineWidth = 7 * (1 - e), t.stroke()) : t.fill());
						}
						t.globalAlpha = 1;
					}
				};
			}(), u = re(), d = re(24), p = (e = {}) => ({
				wing: -.6,
				lookX: 0,
				lookY: 0,
				stretch: 1,
				slosh: 0,
				wave: 0,
				dazed: 0,
				limbs: !1,
				face: "happy",
				time: 0,
				...e
			}), g = p(), _ = p({
				limbs: !0,
				wave: 1
			}), y = p({ limbs: !0 }), b = et(320, 15), x = et(120, 6), S = et(170, 17), C = 0, w = 0, T = 1, D = s(800, 600, r.cols, r.rows, !1, 1), j = null, M = "", N = null, P = null, F = {
				double: "",
				slow: "",
				combo: ""
			}, I = 0, L = !1, R = 0, rt = "focused", z = 0, B = 0, V = 0, H = -1, U = 0, W = 0, it = "#fff", at = !1, G = [], K = (e) => ({
				x: (e % r.cols + .5) * k,
				y: (Math.floor(e / r.cols) + .5) * k
			}), q = (e, t) => {
				rt = e, z = t;
			};
			function J(e, t, n, i, a) {
				let o = 18 + t.length * i * .28, s = r.cols * k;
				l.text(Math.max(o, Math.min(s - o, e.x)), Math.max(i + 24, e.y - 22), t, n, i, a);
			}
			function Y(e, t, n, r) {
				if (e <= 0) return;
				let i = (n / 2 - 10) * e;
				a.lineCap = "round";
				for (let [e, o] of [[11, v], [6, t]]) a.beginPath(), a.moveTo(n / 2 - i, r), a.lineTo(n / 2 + i, r), a.lineWidth = e, a.strokeStyle = o, a.stroke();
			}
			return {
				resize: function(n, i, o) {
					C = n, w = i, T = Math.min(2.5, window.devicePixelRatio || 1), n * i * T * T > 5e6 && (T = Math.max(1, Math.sqrt(5e6 / (n * i))));
					let c = Math.round(n * T), l = Math.round(i * T);
					(e.width !== c || e.height !== l) && (e.width = c, e.height = l), D = s(n, i, r.cols, r.rows, o, T), N = a.createLinearGradient(0, 0, 0, l), N.addColorStop(0, "#0b1740"), N.addColorStop(.55, "#0e2767"), N.addColorStop(1, "#0a1436");
					let u = D.cell * T / k;
					return (!P || Math.abs(P.scale - u) > .01) && (P = function(e) {
						let t = (t) => {
							let n = document.createElement("canvas");
							n.width = n.height = Math.ceil(O * e);
							let r = n.getContext("2d");
							return r.scale(e, e), r.translate(O / 2, O / 2), t(r), n;
						}, n = {
							cookie: t(ae),
							star: t(oe),
							glow: t(se)
						};
						return {
							scale: e,
							draw(e, t, r, i, a = 1) {
								let o = O * a;
								e.drawImage(n[t], r - o / 2, i - o / 2, o, o);
							}
						};
					}(u)), function(e) {
						let t = `${e} ${r.cols} ${r.rows}`;
						if (j && t === M) return;
						M = t;
						let n = r.cols * k, i = r.rows * k;
						j ??= document.createElement("canvas"), j.width = Math.round((n + 32) * e), j.height = Math.round((i + 32) * e);
						let a = j.getContext("2d");
						a.setTransform(e, 0, 0, e, 16 * e, 16 * e);
						let o = (e, t) => {
							a.beginPath(), a.roundRect(-e, -e, n + e * 2, i + e * 2, t);
						};
						o(11, 19), a.fillStyle = v, a.fill(), o(8, 16), a.fillStyle = "#fff", a.fill(), o(4, 12), a.fillStyle = v, a.fill(), o(0, 9), a.save(), a.clip();
						let s = a.createRadialGradient(n / 2, i / 2, k, n / 2, i / 2, Math.max(n, i) * .65);
						s.addColorStop(0, "#1b3f93"), s.addColorStop(1, "#132c6d"), a.fillStyle = s, a.fillRect(0, 0, n, i), a.fillStyle = "rgba(120,180,255,.055)";
						for (let e = 0; e < r.rows; e++) for (let t = e % 2; t < r.cols; t += 2) a.fillRect(t * k, e * k, k, k);
						a.fillStyle = "rgba(140,195,255,.1)";
						let c = 1 / e;
						for (let e = 1; e < r.cols; e++) a.fillRect(e * k, 0, c, i);
						for (let e = 1; e < r.rows; e++) a.fillRect(0, e * k, n, c);
						a.restore();
					}(u), t.width = Math.round(180 * T), t.height = Math.round(150 * T), D;
				},
				start: function() {
					L = !0, at = !1, H = -1, B = V = 0, z = 0, U = W = 0, G.length = 0, b.v = 1, b.speed = x.v = x.speed = S.v = S.speed = 0, g.lookX = m[r.dir], g.lookY = h[r.dir], l.clear();
				},
				step: function(e) {
					I += e, R = tt(R, +!!L, 9, e), U += e, W += e, B = Math.max(0, B - e * 3), V = Math.max(0, V - e * 1.8), H >= 0 && (H += e);
					for (let t = G.length - 1; t >= 0; t--) (G[t] += e * 20) > r.body.length + 2 && G.splice(t, 1);
					if ((z -= e) <= 0) {
						let e = K(r.body[0]), t = K(r.food), n = t.x - e.x, i = t.y - e.y;
						rt = Math.abs(n) + Math.abs(i) <= k * 2.1 && n * m[r.dir] + i * h[r.dir] >= 0 ? "wow" : "focused";
					}
					b.step(1, e), x.step(0, e), S.step(H < 0 ? m[r.dir] * .13 : 0, e), g.lookX = tt(g.lookX, H < 0 ? m[r.dir] : 0, 14, e), g.lookY = tt(g.lookY, H < 0 ? h[r.dir] : 0, 14, e), l.step(e);
				},
				draw: function() {
					if (P && j) {
						if (a.setTransform(1, 0, 0, 1, 0, 0), a.fillStyle = N, a.fillRect(0, 0, e.width, e.height), function() {
							a.lineCap = a.lineJoin = "round", a.strokeStyle = "#8cc3ff", a.lineWidth = 5, a.globalAlpha = .09;
							let t = Math.max(.8, Math.min(1.7, Math.min(C, w) / 480)) * T;
							for (let n = 0; n < c.length; n++) {
								let r = c[n], i = Math.sin(I * .35 + n * 2) * .12, o = t * r.size;
								a.setTransform(Math.cos(i) * o, Math.sin(i) * o, -Math.sin(i) * o, Math.cos(i) * o, r.x * e.width, r.y * e.height + Math.sin(I * .5 + n * 1.7) * 9 * T), a.stroke(r.path);
							}
							a.globalAlpha = 1;
						}(), R < .99 && function(e) {
							let { tall: t } = D, r = t ? {
								x: .5,
								y: w < 620 ? .44 : .475,
								w: C * .94,
								h: w * .4
							} : {
								x: .735,
								y: .53,
								w: C * .46,
								h: w * .84
							}, o = Math.min(r.w / 440, r.h / 400);
							a.setTransform(o * T, 0, 0, o * T, C * r.x * T, (w * r.y + (1 - e) * 30) * T), a.globalAlpha = e;
							let s = d.n = 16, c = +!i;
							for (let e = 0; e < s; e++) {
								let t = e * 47 + Math.sin(I * 1.6) * 3 * c, n = Math.PI * 58, r, i;
								if (t < 205) r = -60 + t, i = 44;
								else if (t < 205 + n) {
									let e = (t - 205) / 58;
									r = 145 + Math.sin(e) * 58, i = 102 - Math.cos(e) * 58;
								} else r = 145 - (t - 205 - n), i = 160;
								d.x[e] = r, d.y[e] = i + Math.sin(I * 3 - e * .75) * 6 * c * Math.min(1, e / 3), d.size[e] = Math.min(1, .55 + (s - 1 - e) * .12);
							}
							let l = o * T;
							n.setScale(l * 82 / 192);
							let u = (e, t, r) => {
								a.save(), a.translate(d.x[t], d.y[t] - 24 - r * .64), ne(a, n, e, I + t, r, .25, Math.sin(I * 2 + t) * .05), a.restore();
							};
							u("green", 5, 74), u("blue", 10, 52), ie(a, d, 23, null), _.time = I, _.slosh = Math.sin(I * 2) * .05, a.save(), a.translate(-74, -26 + Math.abs(Math.sin(I * 2.2)) * -5 * c), a.rotate(Math.sin(I * 1.7) * .03), n.setScale(l * 206 / 544), ee(a, n, _, 206), a.restore(), a.globalAlpha = 1;
						}(1 - R), R > .01) {
							a.globalAlpha = 1;
							let e = D.cell * T / k, t = .94 + .06 * R, i = Math.round(D.x * T) + Math.sin(I * 70) * B * 7 * e, o = Math.round(D.y * T) + Math.cos(I * 57) * B * 5 * e, s = r.cols * k, c = r.rows * k;
							a.setTransform(e * t, 0, 0, e * t, i + s * e * (1 - t) / 2, o + c * e * (1 - t) / 2), a.globalAlpha = Math.min(1, R * 1.3), function(e, t, i) {
								let o = a.globalAlpha;
								if (a.drawImage(j, -16, -16, e + 32, t + 32), V > 0 && (a.globalAlpha = o * V, a.beginPath(), a.roundRect(-6, -6, e + 12, t + 12, 14), a.lineWidth = 6, a.strokeStyle = it, a.stroke(), a.globalAlpha = o), Y(r.double / 10, A.green, e, -6), Y(r.slow / 8, A.blue, e, t + 6), r.food >= 0) {
									let e = K(r.food), t = Math.min(1, U * 5);
									a.globalAlpha = o * (.55 + Math.sin(I * 4) * .15), P.draw(a, "glow", e.x, e.y, 1.05), a.globalAlpha = o, P.draw(a, "cookie", e.x, e.y + Math.sin(I * 4) * 1.6, t * (.94 + Math.sin(I * 4) * .045));
								}
								r.extra && function(e) {
									let { kind: t, cell: i, left: o } = r.extra, s = K(i), c = a.globalAlpha, l = Math.min(1, W * 4), u = o < 2 && Math.sin(I * 18) < -.2 ? .35 : 1;
									a.save(), a.translate(s.x, s.y), a.scale(l, l), a.beginPath(), a.arc(0, 0, 28, 0, 7), a.fillStyle = A[t], a.globalAlpha = c * .22, a.fill(), a.globalAlpha = c, a.beginPath(), a.arc(0, 0, 28, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (o / f[t])), a.lineCap = "round", a.lineWidth = 4, a.strokeStyle = A[t], a.stroke(), a.globalAlpha = c * u, t === "star" ? (a.rotate(Math.sin(I * 3) * .16), P.draw(a, "star", 0, 0, 1 + Math.sin(I * 5) * .06)) : (n.setScale(e * 34 / 192), ne(a, n, t, I, 34)), a.restore();
								}(i), function(e, t, n) {
									let { body: r, cols: i } = t, a = r.length, o = t.progress, s = (e) => e < a ? r[e] : e === a ? t.tailFrom : t.tailBefore, c = (e) => (s(e) % i + .5) * n, l = (e) => (Math.floor(s(e) / i) + .5) * n;
									e.n = a;
									for (let n = 0; n < a; n++) {
										let r = t.grew && n === a - 1 ? n : 1 - o + n, i = Math.min(a, Math.round(r)), s = r - i, u = c(i), d = l(i), f = Math.min(.5, Math.max(0, i - (1 - o)));
										if (i > 0 && Math.abs(s) < f) {
											let t = (s + f) / (2 * f), r = (1 - t) * (1 - t) * f, a = t * t * f;
											e.x[n] = u + (c(i - 1) - u) * r + (c(i + 1) - u) * a, e.y[n] = d + (l(i - 1) - d) * r + (l(i + 1) - d) * a;
										} else {
											let t = s < 0 ? Math.max(0, i - 1) : Math.min(a, i + 1), r = Math.abs(s);
											e.x[n] = u + (c(t) - u) * r, e.y[n] = d + (l(t) - d) * r;
										}
										let p = a - 1 - n + (t.grew ? 1 - o : 0);
										e.size[n] = Math.min(1, .62 + p * .13) * (t.grew && n === a - 1 ? o : 1);
									}
								}(u, r, k);
								for (let e of G) for (let t = Math.max(1, Math.floor(e) - 1); t <= e + 2 && t < u.n; t++) u.size[t] *= 1 + .2 * Math.max(0, 1 - Math.abs(t - e) / 1.5);
								if (H >= 0) for (let e = 1; e < u.n; e++) u.size[e] *= 1 - .22 * Math.max(0, 1 - Math.abs(e - H * 26) / 3);
								let s = r.double > 0 ? r.double : r.slow, c = s > 0 && (s > 2 || Math.sin(I * 16) > 0) ? r.double > 0 ? "#3fbf5c" : "#4fb4f7" : null;
								ie(a, u, 18.6, c);
								let d = H < 0 ? 0 : Math.max(0, 1 - H * 2.2) * Math.sin(Math.min(1, H * 9) * Math.PI * .5) * -13;
								g.time = I, g.face = rt, g.stretch = Math.max(.75, Math.min(1.3, b.v)), g.slosh = Math.max(-.45, Math.min(.45, x.v)) - S.v * .8, g.dazed = H < 0 ? 0 : Math.min(1, H * 4), a.save(), a.translate(u.x[0] + m[r.aim] * d, u.y[0] - 4 + h[r.aim] * d), a.rotate(S.v + (H < 0 ? Math.sin(I * 9) * .025 : Math.sin(H * 18) * .2 * Math.max(0, 1 - H))), n.setScale(i * le / 544), ee(a, n, g, le), H >= 0 && te(a, I, Math.min(1, H * 4), -42), a.restore(), l.draw(a), a.globalAlpha = o;
							}(s, c, e), a.globalAlpha = 1;
						}
						(H >= 0 || r.full) && function() {
							let e = at || r.full, a = t.width / 180;
							o.setTransform(1, 0, 0, 1, 0, 0), o.clearRect(0, 0, t.width, t.height);
							let s = e && !i ? Math.abs(Math.sin(I * 5)) : 0;
							y.time = I, y.face = e ? "happy" : "dizzy", y.wing = e ? .75 + Math.sin(I * 14) * .25 : -.8, y.dazed = e ? 0 : .5, y.stretch = 1 + s * .06, y.slosh = Math.sin(I * (e ? 9 : 2.4)) * .12, o.setTransform(a, 0, 0, a, 90 * a, (90 - s * 14) * a), o.rotate(Math.sin(I * (e ? 5 : 2)) * .06), n.setScale(a * 94 / 544), ee(o, n, y, 94), e || te(o, I, 1.3, -70, 34);
						}();
					}
				},
				onEvent: function(e) {
					switch (e.type) {
						case "turn":
							x.speed -= m[r.dir] * 2.4 || (Math.random() < .5 ? 1.2 : -1.2);
							break;
						case "food": {
							let t = K(e.cell);
							U = 0, r.extra && (W = Math.min(W, f[r.extra.kind] - r.extra.left)), G.length < 6 && G.push(0), b.speed += 4.4, q("happy", .45), l.burst("crumb", t.x, t.y, 9, ue), l.ring(t.x, t.y, 34), J(t, `+${e.points}`, r.double > 0 ? A.green : "#fff", 24), e.combo > 1 && J({
								x: t.x,
								y: t.y - 24
							}, `${F.combo} x${e.combo}`, "#ffd34d", 17);
							break;
						}
						case "extra": {
							let t = K(e.cell);
							W = 0, b.speed += 6, q("happy", 1), l.burst("star", t.x, t.y, 14, [A[e.kind], "#fff"], 1.4), l.ring(t.x, t.y, 78, A[e.kind]), J(t, `+${e.points}`, A[e.kind], 32), e.kind !== "star" && J({
								x: t.x,
								y: t.y - 34
							}, e.kind === "green" ? F.double : F.slow, "#fff", 24, 1.5);
							break;
						}
						case "missed": {
							let t = K(e.cell);
							W = 0, l.burst("crumb", t.x, t.y, 7, ["#fff", "#6dc4fc"], .7);
							break;
						}
						case "level":
							V = 1, it = "#6dc4fc";
							break;
						case "record":
							l.burst("star", K(r.body[0]).x, K(r.body[0]).y, 16, ["#ffd34d", "#fff"], 1.7);
							break;
						case "crash": {
							let t = K(r.body[0]);
							H = 0, B = +!i, e.wall && (V = 1, it = "#ff5c78"), q("dizzy", 1e9), l.burst("star", t.x + m[r.aim] * 20, t.y + h[r.aim] * 20, 12, [
								"#fff",
								"#6dc4fc",
								"#ffd34d"
							], 1.5);
							break;
						}
						case "full": q("happy", 1e9);
					}
				},
				celebrate: function() {
					at = !0;
					let e = D.cell / k;
					l.rain(-D.x / e, C / e, -D.y / e, i ? 24 : 90, de);
				},
				setLabels: (e) => {
					F = e;
				},
				destroy() {
					e.width = e.height = t.width = t.height = 0, j && (j.width = j.height = 0), j = P = null;
				}
			};
		}(N.canvas, N.portrait, e, o, c), x.setLabels(z[d]), $(!0), N.game.classList.add("loaded"), Q(), C && Y());
	}).catch((e) => console.error("WebLab Snake could not load its pictures", e)), sn;
};
export { n as createGame, n as default };
