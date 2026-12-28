// src/weblab-space/config.ts
var oi = {
	double: 14,
	triple: 12,
	rapid: 10,
	green: 14,
	blue: 14
}, si = Object.keys(oi), oo = {
	bug: {
		hp: 1,
		r: 19,
		hw: 0,
		hh: 0,
		points: 10
	},
	glitch: {
		hp: 2,
		r: 17,
		hw: 0,
		hh: 0,
		points: 15
	},
	spam: {
		hp: 4,
		r: 24,
		hw: 28,
		hh: 20,
		points: 20
	},
	popup: {
		hp: 12,
		r: 44,
		hw: 38,
		hh: 30,
		points: 40
	},
	rockS: {
		hp: 1,
		r: 13,
		hw: 0,
		hh: 0,
		points: 5
	},
	rockM: {
		hp: 3,
		r: 23,
		hw: 0,
		hh: 0,
		points: 8
	},
	rockL: {
		hp: 7,
		r: 37,
		hw: 0,
		hh: 0,
		points: 12
	}
}, r = {
	megabug: {
		hp: 100,
		hw: 62,
		hh: 44,
		phases: 2,
		points: 300
	},
	error404: {
		hp: 160,
		hw: 80,
		hh: 52,
		phases: 2,
		points: 500
	},
	cube: {
		hp: 260,
		hw: 66,
		hh: 68,
		phases: 3,
		points: 1e3
	}
}, i = 1e3, a = (e, t) => 100 * e + 20 * t;
function o(e) {
	let t = Math.max(0, e - 5);
	return {
		shot: Math.min(300, 165 + e * 14 + t * 3),
		pace: Math.min(1.7, .92 + e * .07),
		fire: Math.min(2.2, .45 + e * .19),
		tough: 1 + t * .12
	};
}
var s = {
	sq: {
		play: "Luaj",
		again: "Luaj përsëri",
		resume: "Vazhdo",
		next: "Vazhdo",
		endless: "Vazhdo lojën",
		paused: "Pauzë",
		over: "Loja mbaroi",
		victory: "Fitore!",
		victoryText: "Galaktika e WebLab është e sigurt. A i përballon dot edhe sektorët pa fund?",
		record: "Rekord i ri personal!",
		recordLive: "Rekord i ri!",
		score: "Pikët",
		best: "Rekordi",
		kills: "Armiq të mposhtur",
		bonus: "Bonusi i nivelit",
		reached: "Niveli",
		cleared: (e) => `Niveli ${e} u kalua!`,
		earned: "pikë në këtë nivel",
		tagline: "Piloto anijen, mposht armiqtë dhe mbro galaktikën e WebLab.",
		move: "Lëviz",
		fire: "Qëllo",
		pause: "Pauzë",
		mouse: "Miu",
		mouseHelp: "Lëviz dhe qëllo",
		drag: "Rrëshqit",
		button: "Butoni",
		games: "Lojërat",
		restart: "Nis nga fillimi",
		soundOn: "Ndiz zërin",
		soundOff: "Fik zërin",
		musicOn: "Ndiz muzikën",
		musicOff: "Fik muzikën",
		sound: "Zëri",
		music: "Muzika",
		auto: "Qitje automatike",
		on: "Ndezur",
		off: "Fikur",
		share: "Ndaj rezultatin",
		copied: "U kopjua",
		shareText: (e) => `Bëra ${e} pikë në WebLab Space. A më kalon dot?`,
		level: (e) => `Niveli ${e}`,
		levels: [
			"Stërvitje në hapësirë",
			"Fusha e asteroidëve",
			"Territori armik",
			"Hapësira e thellë",
			"Beteja e fundit"
		],
		sector: "Sektori pa fund",
		warning: "Kujdes!",
		health: "Jeta",
		bosses: {
			megabug: "Mega Bug",
			error404: "Error 404",
			cube: "Kubi i Errët"
		},
		powers: {
			double: "Dy të shtëna!",
			triple: "Tri të shtëna!",
			shield: "Mburojë!",
			rapid: "Qitje e shpejtë!",
			health: "+1 jetë",
			score: "Pikë bonus!",
			green: "Shoku i gjelbër!",
			blue: "Shoku blu!"
		},
		gameLabel: "WebLab Space, lojë hapësinore"
	},
	en: {
		play: "Play",
		again: "Play again",
		resume: "Resume",
		next: "Continue",
		endless: "Keep flying",
		paused: "Paused",
		over: "Game over",
		victory: "Victory!",
		victoryText: "The WebLab galaxy is safe. Can you also hold the endless sectors?",
		record: "New personal record!",
		recordLive: "New record!",
		score: "Score",
		best: "Best",
		kills: "Enemies defeated",
		bonus: "Level bonus",
		reached: "Level",
		cleared: (e) => `Level ${e} complete!`,
		earned: "points in this level",
		tagline: "Fly the ship, beat the enemies and protect the WebLab galaxy.",
		move: "Move",
		fire: "Shoot",
		pause: "Pause",
		mouse: "Mouse",
		mouseHelp: "Move and shoot",
		drag: "Drag",
		button: "Button",
		games: "Games",
		restart: "Restart",
		soundOn: "Turn sound on",
		soundOff: "Turn sound off",
		musicOn: "Turn music on",
		musicOff: "Turn music off",
		sound: "Sound",
		music: "Music",
		auto: "Auto-fire",
		on: "On",
		off: "Off",
		share: "Share score",
		copied: "Copied",
		shareText: (e) => `I scored ${e} in WebLab Space. Can you beat me?`,
		level: (e) => `Level ${e}`,
		levels: [
			"Space training",
			"Asteroid field",
			"Enemy territory",
			"Deep space",
			"The final battle"
		],
		sector: "Endless sector",
		warning: "Warning!",
		health: "Health",
		bosses: {
			megabug: "Mega Bug",
			error404: "Error 404",
			cube: "The Dark Cube"
		},
		powers: {
			double: "Double shot!",
			triple: "Triple shot!",
			shield: "Shield!",
			rapid: "Rapid fire!",
			health: "+1 health",
			score: "Bonus points!",
			green: "Green friend!",
			blue: "Blue friend!"
		},
		gameLabel: "WebLab Space, a space shooter"
	}
}, 
// src/weblab-space/input.ts
c = {
	ArrowLeft: "left",
	KeyA: "left",
	ArrowRight: "right",
	KeyD: "right",
	ArrowUp: "up",
	KeyW: "up",
	ArrowDown: "down",
	KeyS: "down",
	Space: "fire"
}, l = 1.25, 
// src/weblab-space/music.ts
u = (e) => 440 * 2 ** ((e - 69) / 12), d = {
	calm: [
		[
			57,
			60,
			64
		],
		[
			53,
			57,
			60
		],
		[
			55,
			60,
			64
		],
		[
			55,
			59,
			62
		]
	],
	play: [
		[
			57,
			60,
			64
		],
		[
			53,
			57,
			60
		],
		[
			55,
			60,
			64
		],
		[
			55,
			59,
			62
		]
	],
	boss: [
		[
			57,
			60,
			64
		],
		[
			58,
			62,
			65
		],
		[
			57,
			60,
			64
		],
		[
			56,
			59,
			64
		]
	]
}, f = {
	calm: 96,
	play: 122,
	boss: 144
}, p = [
	0,
	1,
	2,
	1,
	3,
	1,
	2,
	1
], m = [
	[12, 7],
	[],
	[15, 5],
	[14, 3],
	[12, 7],
	[],
	[19, 6],
	[17, 2]
], 
// src/weblab-space/projectiles.ts
h = {
	laser: 6,
	star: 9,
	orb: 6,
	big: 11,
	shard: 5
}, g = (e) => ({
	next: 0,
	items: Array.from({ length: e }, () => ({
		on: !1,
		kind: "orb",
		x: 0,
		y: 0,
		vx: 0,
		vy: 0,
		r: 0,
		age: 0
	}))
});
function _(e, t, n, r, i, a) {
	let o = e.items.length;
	for (let s = 0; s < o; s++) {
		let c = e.items[(e.next + s) % o];
		if (!c.on) {
			e.next = (e.next + s + 1) % o, c.on = !0, c.kind = t, c.x = n, c.y = r, c.vx = i, c.vy = a, c.r = h[t], c.age = 0;
			return;
		}
	}
}
function v(e, t, n, r) {
	for (let i of e.items) i.on && (i.age += t, i.x += i.vx * t, i.y += i.vy * t, i.y < -24 || i.y > r + 24 || i.x < -24 || i.x > n + 24) && (i.on = !1);
}
function y(e, t, n, r, i) {
	let a = Math.hypot(e.vx, e.vy), o = Math.hypot(t - e.x, n - e.y) || 1, s = 1 - Math.exp(-r * i);
	e.vx += ((t - e.x) / o * a - e.vx) * s, e.vy += ((n - e.y) / o * a - e.vy) * s;
	let c = Math.hypot(e.vx, e.vy) || 1;
	e.vx *= a / c, e.vy *= a / c;
}
var b = (e) => {
	for (let t of e.items) t.on = !1;
}, 
// src/weblab-space/enemies.ts
x = () => ({
	on: !1,
	kind: "bug",
	x: 0,
	y: 0,
	vx: 0,
	vy: 0,
	r: 0,
	hw: 0,
	hh: 0,
	hp: 0,
	max: 0,
	age: 0,
	since: 0,
	mode: 0,
	ax: 0,
	ay: 0,
	phase: 0,
	reload: 0,
	flash: 0,
	rot: 0,
	spin: 0,
	variant: 0
}), S = () => Array.from({ length: 48 }, x), C = (e) => e === "rockS" || e === "rockM" || e === "rockL";
function w(e, t, n, r, i = 0) {
	let a = e.enemies.find((e) => !e.on);
	if (!a) return null;
	let o = oo[t], s = e.rand;
	return Object.assign(a, x(), o, {
		on: !0,
		kind: t,
		x: n,
		y: r,
		ax: n,
		vx: i
	}), a.hp = a.max = t === "popup" || t === "rockL" || t === "spam" ? Math.round(o.hp * e.hard.tough) : o.hp, a.phase = s() * 6.28, a.reload = .6 + s() * 1.6, a.variant = Math.floor(s() * 2), C(t) && (a.vy = (t === "rockS" ? 150 + s() * 90 : t === "rockM" ? 105 + s() * 55 : 72 + s() * 26) * e.hard.pace, a.vx = i || (s() - .5) * 50, a.spin = (s() - .5) * (t === "rockL" ? 1 : 3), a.rot = s() * 6), t === "spam" && (a.ay = e.inset + 40 + s() * 110), t === "glitch" && (a.ay = e.inset + 20 + s() * 60), a;
}
function T(e, [, t, n, r]) {
	let i = oo[t], a = Math.max(i.r, i.hw) + 10, o = e.w - a * 2, s = Math.max(1, Math.floor(o / (a * 2.1)) + 1), c = (n, r, i = -a - 6, o = 0) => e.pending.push({
		in: n,
		kind: t,
		x: r,
		y: i,
		vx: o
	}), l = e.rand() < .5 ? 1 : -1;
	switch (n) {
		case "row":
			for (let t = 0; t < r; t++) {
				let n = Math.floor(t / s), i = Math.min(s, r - n * s), l = t % s;
				c(n * .7, a + o * (i === 1 ? .25 + e.rand() * .5 : (l + .5) / i));
			}
			break;
		case "vee": {
			let t = Math.min(a * 2.2, o / Math.max(1, r - 1));
			for (let n = 0; n < r; n++) {
				let i = n - (r - 1) / 2;
				c(Math.abs(i) * .24, e.w / 2 + i * t);
			}
			break;
		}
		case "stream": {
			let t = a + o * (.25 + e.rand() * .5);
			for (let e = 0; e < r; e++) c(e * .36, t + Math.sin(e * .9) * o * .24 * l);
			break;
		}
		case "sides":
			for (let t = 0; t < r; t++) {
				let n = t % 2 ? 1 : -1;
				c(Math.floor(t / 2) * .55, n < 0 ? -a : e.w + a, e.inset + 10 + t % 4 * 16, -n * (e.w * .42 + (t >> 1) * 26));
			}
			break;
		case "scatter": for (let n = 0; n < r; n++) c(n * (t === "rockL" ? .9 : .42), a + o * ((n * .618 + e.rand() * .25) % 1));
	}
}
function E(e, t, n, r, i = "orb", a = 0) {
	let o = e.ship.x - t, s = e.ship.y - n, c = Math.atan2(s, o) + a;
	_(e.foeShots, i, t, n, Math.cos(c) * r, Math.sin(c) * r);
}
var D = (e, t) => e.phase !== "dead" && t.y > 10 && t.y < e.h * .58 && e.ship.y - t.y > 130;
function O(e, t, n) {
	let { pace: r, shot: i, fire: a } = e.hard;
	t.age += n, t.since += n, t.flash = Math.max(0, t.flash - n), t.reload -= n * a;
	let o = Math.max(t.r, t.hw) + 4;
	switch (t.kind) {
		case "bug":
			t.vx *= Math.exp(-1.1 * n), t.ax += t.vx * n, t.y += 84 * r * Math.min(1, .45 + t.age * .4) * n, t.x = t.ax + Math.sin(t.age * 2.3 + t.phase) * 22 * Math.min(1, t.age), t.rot = Math.cos(t.age * 2.3 + t.phase) * -.16, t.reload < 0 && (t.reload = 2.6 + e.rand() * 2.2, D(e, t) && _(e.foeShots, "orb", t.x, t.y + 16, 0, i));
			break;
		case "glitch":
			if (t.mode === 0) t.vx *= Math.exp(-1.1 * n), t.ax += t.vx * n, t.y += (t.ay + 30 - t.y) * (1 - Math.exp(-3.4 * n)), t.x = t.ax + (t.since > .75 ? Math.sin(t.age * 70) * 2.5 : 0), t.since > 1.25 && (t.mode = 1, t.since = 0, t.vy = 60, e.level >= 3 && D(e, t) && E(e, t.x, t.y + 14, i * 1.15, "shard"));
			else {
				t.vy = Math.min(350 * r, t.vy + 620 * n), t.y += t.vy * n, e.ship.y - t.y > 150 && (t.ax += Math.max(-150, Math.min(150, (e.ship.x - t.ax) * 1.6)) * n);
				let i = Math.abs((t.since * 1.9 + .25) % 1 * 2 - 1) * 2 - 1, a = t.ax + i * 34 * Math.min(1, t.since * 2);
				t.rot = Math.max(-.4, Math.min(.4, (t.x - a) / n / 500)), t.x = a;
			}
			break;
		case "spam":
			t.mode === 0 ? (t.y += (t.ay - t.y) * (1 - Math.exp(-2.4 * n)), t.since > 1.4 && (t.mode = 1, t.since = 0)) : t.since > 7 ? t.y += Math.min(230, (t.since - 7) * 260) * n : (t.y = t.ay + Math.sin(t.age * 2) * 6, t.reload < 0 && (t.reload = 2.3, D(e, t) && E(e, t.x, t.y + 18, i * 1.05))), t.x = t.ax + Math.sin(t.age * 1.1 + t.phase) * 46 * Math.min(1, t.age * .7), t.rot = Math.sin(t.age * 3) * .08;
			break;
		case "popup":
			if (t.y += (t.y < e.h * .5 ? 46 : 120) * r * Math.min(1, .5 + t.age * .2) * n, t.x = t.ax + Math.sin(t.age * .9 + t.phase) * 26 * Math.min(1, t.age * .6), t.reload < 0 && (t.reload = 3, D(e, t))) for (let n of [
				-.3,
				0,
				.3
			]) E(e, t.x, t.y + 26, i * .92, "orb", n);
			break;
		default: t.x += t.vx * n, t.y += t.vy * n, t.rot += t.spin * n, (t.x < o && t.vx < 0 || t.x > e.w - o && t.vx > 0) && (t.vx = -t.vx);
	}
	!C(t.kind) && (t.kind !== "bug" && t.kind !== "glitch" || Math.abs(t.vx) < 40) && (t.ax = Math.max(o, Math.min(e.w - o, t.ax)), t.x = Math.max(o, Math.min(e.w - o, t.x))), t.y > e.h + 60 && (t.on = !1);
}
// src/weblab-space/boss.ts
var k = {
	megabug: [[
		"fan",
		"brood",
		"fan",
		"charge"
	], [
		"fan",
		"charge",
		"ring",
		"brood"
	]],
	error404: [[
		"ring",
		"beams",
		"fan",
		"brood"
	], [
		"beams",
		"wall",
		"ring",
		"beams",
		"brood"
	]],
	cube: [
		[
			"fan",
			"ring",
			"charge",
			"brood"
		],
		[
			"spiral",
			"beams",
			"wall",
			"charge"
		],
		[
			"wall",
			"spiral",
			"beams",
			"ring",
			"charge"
		]
	]
}, A = 2.6, j = {
	megabug: 14,
	error404: 26,
	cube: 30
}, M = () => ({
	on: !1,
	kind: "megabug",
	x: 0,
	y: 0,
	r: 0,
	hw: 0,
	hh: 0,
	hp: 0,
	max: 0,
	phase: 0,
	phases: 1,
	age: 0,
	flash: 0,
	arriving: !1,
	dying: 0,
	attack: null,
	t: 0,
	n: 0,
	turn: 0,
	plan: 0,
	rest: 0,
	sway: 0,
	homeY: 0,
	goal: 0,
	tell: 0,
	beams: [
		0,
		1,
		2
	].map(() => ({
		dx: 0,
		t: 0,
		life: 0,
		hw: 0,
		on: !1
	}))
}), N = (e) => {
	for (let t of e.beams) t.on = !1;
};
function P(e) {
	N(e), e.attack = null, e.tell = 0, e.rest = 1.5;
}
var F = (e, t, n) => e.n < n && e.t >= e.n * t && (e.n++, !0), ee = {
	fan(e, t) {
		let n = 3 + t.phase;
		if (F(t, .7, n)) {
			let n = 2 + +(t.phase > 0);
			for (let r = -n; r <= n; r++) E(e, t.x, t.y + t.hh * .6, e.hard.shot, r === 0 ? "big" : "orb", r * .24);
			e.emit({ type: "bossShot" });
		}
		return t.t > n * .7 + .1;
	},
	brood(e, t) {
		let n = 3 + t.phase;
		if (F(t, .4, n)) {
			let n = t.n % 2 ? 1 : -1;
			w(e, t.kind === "megabug" ? "bug" : "glitch", t.x + n * t.hw * .7, t.y + t.hh * .5, n * 140);
		}
		return t.t > n * .4 + 1;
	},
	charge(e, t, n) {
		t.n === 0 && (t.n = 1, t.goal = Math.max(t.hw, Math.min(e.w - t.hw, e.ship.x)), e.emit({ type: "charge" }));
		let r = e.h - t.hh - 60;
		return t.n === 1 ? (t.x += (t.goal - t.x) * (1 - Math.exp(-5 * n)), t.y += Math.min(780, 160 + t.t * 1500) * n, t.y >= r && (t.n = 2, t.t = 0, e.emit({
			type: "slam",
			x: t.x,
			y: t.y + t.hh
		})), !1) : (t.t > .35 && (t.y += (t.homeY - t.y) * (1 - Math.exp(-2.6 * n))), t.t > .35 && t.y - t.homeY < 8);
	},
	ring(e, t) {
		let n = 3 + t.phase;
		if (F(t, .85, n)) {
			let n = 14 + t.phase * 2;
			for (let r = 0; r < n; r++) {
				let i = t.turn + t.n * .22 + r / n * 6.2832;
				_(e.foeShots, "orb", t.x, t.y, Math.cos(i) * e.hard.shot * .85, Math.sin(i) * e.hard.shot * .85);
			}
			e.emit({ type: "bossShot" });
		}
		return t.t > n * .85 + .2;
	},
	beams(e, t, n) {
		let r = t.kind === "cube" && t.phase > 1 ? 3 : 2;
		if (t.n === 0) {
			t.n = 1;
			let n = Math.min(t.hw * 1.5, e.w * .3);
			for (let e = 0; e < r; e++) Object.assign(t.beams[e], {
				on: !0,
				t: 0,
				life: 3,
				hw: 13,
				dx: (e - (r - 1) / 2) * n
			});
			e.emit({ type: "beams" });
		}
		for (let e of t.beams) e.on && (e.t += n) > e.life && (e.on = !1);
		return t.t > 1.4 && t.t < 2.8 && t.t > 1.4 + (t.n - 1) * .7 && (t.n++, E(e, t.x, t.y + t.hh * .6, e.hard.shot)), t.t > 3.1;
	},
	spiral(e, t) {
		let n = 34 + t.phase * 6;
		if (F(t, .085, n)) {
			for (let n of [0, Math.PI]) {
				let r = t.turn + t.n * .31 + n;
				_(e.foeShots, "shard", t.x, t.y, Math.cos(r) * e.hard.shot * .8, Math.sin(r) * e.hard.shot * .8);
			}
			t.n % 6 == 0 && e.emit({ type: "bossShot" });
		}
		return t.t > n * .085 + .5;
	},
	wall(e, t) {
		if (F(t, 1.25, 3)) {
			let n = t.n === 1 ? e.ship.x : t.goal;
			t.goal = Math.max(62, Math.min(e.w - 62, n + (e.rand() - .5) * 320));
			for (let n = 17; n < e.w; n += 34) Math.abs(n - t.goal) > 62 && _(e.foeShots, "orb", n, t.y + t.hh * .4, 0, e.hard.shot * .8);
			e.emit({ type: "bossShot" });
		}
		return t.t > 4.15;
	}
}, 
// src/weblab-space/render/mascots.ts
I = "#0b0c16", te = "#1677f2", ne = .075, re = .155, ie = {
	x: 519,
	y: 530
}, L = (e, t, n) => e + (t - e) * n, R = (e, t, n) => [L(e[0], t[0], n), L(e[1], t[1], n)];
function z(e, t, n, r, i, a) {
	e.beginPath(), e.moveTo(t[0], t[1]), e.quadraticCurveTo(n[0], n[1], r[0], r[1]), e.lineWidth = i, e.strokeStyle = a, e.stroke();
}
var ae = [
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
], B = [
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
function oe(e, t, n) {
	e.save(), e.scale(ne, ne), e.lineCap = e.lineJoin = "round";
	let r = Math.sin(n.time * 2.6) * .012 * (1 - n.fly);
	e.scale(1 / Math.sqrt(n.stretch) - r, n.stretch + r), e.translate(-ie.x, -ie.y);
	let i = Math.sin(n.time * 7) * .12, a = ["footL", "footR"].map((e, t) => {
		let r = t ? 1 : -1;
		return {
			name: e,
			hip: [t ? 588 : 452, 770],
			x: (t ? 626 : 410) - n.fly * 20 - n.rise * 10 + r * n.dazed * 24,
			y: 822 - n.rise * 10 + r * i * 40 * n.fly,
			r: n.fly * (.2 + n.rise * .18) + r * i + r * n.dazed * .3
		};
	}), o = (n.wing + 1) / 2, s = Math.sin(n.time * 24) * 16 * Math.max(0, -n.rise) * n.fly, c = R([176, 712], [150, 398], o), l = R([870, 712], [892, 398], o);
	c = [c[0], c[1] + s], l = [l[0], l[1] - s], c = R(c, [237, 648], n.wave), l = R(l, [789 + Math.sin(n.time * 7) * 26, 284 + Math.abs(Math.sin(n.time * 7)) * 8], n.wave), c = R(c, [160, 560], n.dazed), l = R(l, [880, 560], n.dazed);
	let u = [L(345, 312, n.wave), L(545, 612, n.wave)], d = [L(695, 700, n.wave), L(545, 520, n.wave)], f = [(c[0] + u[0]) / 2 - 14, (c[1] + u[1]) / 2 + 26], p = R([(l[0] + d[0]) / 2 + 14, (l[1] + d[1]) / 2 + 26], [l[0], L(d[1], l[1], .42) + 20], n.wave);
	for (let r of [!0, !1]) {
		for (let i of n.seated ? [] : a) z(e, i.hip, [(i.hip[0] + i.x) / 2, (i.hip[1] + i.y) / 2], [i.x - 4, i.y - 12], r ? 78 : 30, r ? "#fff" : I), e.save(), e.translate(i.x, i.y), e.rotate(i.r), r ? t.rim(e, i.name, -72, -42) : t.part(e, i.name, -72, -42), e.restore();
		for (let [n, i, a] of [[
			u,
			f,
			c
		], [
			d,
			p,
			l
		]]) r ? (z(e, n, i, a, 116, "#fff"), t.rim(e, "hand", a[0] - 54, a[1] - 54)) : (z(e, n, i, a, 68, I), z(e, n, i, a, 38, "#fdfefe"), t.part(e, "hand", a[0] - 54, a[1] - 54));
		r && t.rim(e, "body");
	}
	t.part(e, "body"), function(e, t, n) {
		let r = (e) => 628 + (e - 519) * n.slosh + Math.sin(e * .026 + n.time * 5) * 5 + Math.sin(e * .011 - n.time * 3) * 4;
		e.save(), e.beginPath(), ae.forEach(([t, n], r) => r ? e.lineTo(t, n) : e.moveTo(t, n)), e.closePath(), e.clip(), e.beginPath(), e.moveTo(260, 780);
		for (let t = 260; t <= 780; t += 26) e.lineTo(t, r(t));
		e.lineTo(780, 780), e.fillStyle = te, e.fill(), e.fillStyle = "rgba(255,255,255,.55)";
		for (let [t, i, a] of B) {
			let o = (n.time * a + t * .013) % 1, s = t + Math.sin(n.time * 2 + t) * 5;
			e.beginPath(), e.arc(s, L(752, r(s) + i, o), i * Math.min(1, o * 6, (1 - o) * 6), 0, 7), e.fill();
		}
		e.restore(), e.save(), e.translate(517, 694), e.rotate(Math.max(-.12, Math.min(.12, n.slosh * .5))), t.part(e, "code", -65, -38 + Math.sin(n.time * 3) * 2), e.restore();
	}(e, t, n), function(e, t, n) {
		e.save(), e.translate(n.fly * 14, n.face === "dizzy" ? 0 : -n.rise * 9), t.part(e, "cheekL"), t.part(e, "cheekR"), e.strokeStyle = e.fillStyle = I, e.lineWidth = 15;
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
function se(e, t, n, r, i, a = 0) {
	e.beginPath();
	for (let i = 0; i < 10; i++) {
		let a = -Math.PI / 2 + i * Math.PI / 5, o = i % 2 ? r * .48 : r;
		e.lineTo(t + Math.cos(a) * o, n + Math.sin(a) * o);
	}
	e.closePath(), a && (e.lineJoin = "round", e.lineWidth = a * 2, e.strokeStyle = I, e.stroke()), e.fillStyle = i, e.fill();
}
function ce(e, t, n, r, i = 1, a = 1, o = 0) {
	let s = n === "green" ? 190 : 192, c = n === "green" ? [47, 125] : [54, 132];
	e.save(), e.scale(re / Math.sqrt(a), re * a), e.rotate(o + Math.sin(r * 5) * .05), e.lineCap = "round";
	for (let a of [!0, !1]) {
		for (let t = 0; t < 2; t++) {
			let n = c[t] - s / 2 + 3, o = Math.sin(r * 11 + t * Math.PI) * 15 * i;
			z(e, [n, 84], [n, 104], [n + o, 124], a ? 54 : 15, a ? "#fff" : I);
		}
		a ? t.rim(e, n, -s / 2, -112) : t.part(e, n, -s / 2, -112);
	}
	e.restore();
}
function le(e, t, n, r, i = .2) {
	let a = Math.sin(n * 4) * .025;
	e.save(), e.scale(1 + a, 1 - a), e.beginPath(), e.arc(0, 0, t, 0, 7);
	let o = e.globalAlpha;
	e.globalAlpha = o * i, e.fillStyle = r, e.fill(), e.globalAlpha = o, e.lineCap = "round", e.lineWidth = 3, e.strokeStyle = "#fff", e.stroke(), e.beginPath(), e.arc(0, 0, t - 8, Math.PI * 1.08, Math.PI * 1.4), e.lineWidth = 4, e.stroke(), e.restore();
}
// src/weblab-space/render/bossArt.ts
var ue = {
	megabug: [
		"#e8325a",
		"#ff8fa3",
		"#ffd34d"
	],
	error404: [
		"#7a4be0",
		"#b78cff",
		"#3ff0ff"
	],
	cube: [
		"#8a1f6a",
		"#ff4d6d",
		"#ffa63d"
	]
}, de = new Path2D("M-60 -64Q-66 -64 -65 -56Q-61 0 -66 54Q-67 64 -56 64Q0 59 54 65Q66 66 64 54Q60 0 65 -54Q66 -66 54 -65Q0 -61 -60 -64Z"), 
// src/weblab-space/render/background.ts
et = (e, t) => Object.assign(document.createElement("canvas"), {
	width: Math.ceil(e),
	height: Math.ceil(t)
}), tt = [
	{
		top: "#0a1a45",
		bottom: "#0c2a66",
		clouds: [
			"#1677f2",
			"#0f4fae",
			"#2aa7e8"
		],
		planet: [
			"#4aa0f7",
			"#123a80",
			"#7cc3ff"
		],
		ring: !1,
		rocks: !1
	},
	{
		top: "#08163a",
		bottom: "#0b2f55",
		clouds: [
			"#158aa8",
			"#13578f",
			"#1fb6b2"
		],
		planet: [
			"#6a86a8",
			"#22385c",
			"#8fa9c6"
		],
		ring: !1,
		rocks: !0
	},
	{
		top: "#0d1240",
		bottom: "#1d1f63",
		clouds: [
			"#4b3fd0",
			"#1b4fb8",
			"#7a3fc4"
		],
		planet: [
			"#7d6be0",
			"#2a2470",
			"#a394f2"
		],
		ring: !0,
		rocks: !1
	},
	{
		top: "#050d24",
		bottom: "#082040",
		clouds: [
			"#0e4a9a",
			"#0a7c9c",
			"#123a80"
		],
		planet: [
			"#2f8fa8",
			"#0b2c4a",
			"#58c3cf"
		],
		ring: !0,
		rocks: !1
	},
	{
		top: "#100b33",
		bottom: "#2a1450",
		clouds: [
			"#8a2f9a",
			"#3a2fb0",
			"#c23a78"
		],
		planet: [
			"#a8456f",
			"#3a1440",
			"#d9739a"
		],
		ring: !1,
		rocks: !0
	}
], V = 256, nt = 4, H = 420, 
// src/weblab-space/icons.ts
rt = {
	double: {
		path: "M8 5v14M16 5v14",
		fill: !1,
		color: "#6dc4fc"
	},
	triple: {
		path: "M5 9v10M12 5v14M19 9v10",
		fill: !1,
		color: "#4f9bff"
	},
	shield: {
		path: "M12 3l7 2.6v5.2c0 5-3 8-7 10.2-4-2.200-7-5.200-7-10.200V5.600z",
		fill: !0,
		color: "#4fe0dc"
	},
	rapid: {
		path: "M13.500 2L5 13.500h6L10 22l9-12h-6.200z",
		fill: !0,
		color: "#ffa63d"
	},
	health: {
		path: "M12 5v14M5 12h14",
		fill: !1,
		color: "#ff6b81"
	},
	score: {
		path: "M12 2.500l2.900 6.200 6.700.800-5 4.600 1.400 6.700-6-3.400-6 3.400 1.400-6.700-5-4.600 6.700-.800z",
		fill: !0,
		color: "#ffd34d"
	},
	green: {
		path: "M5 10q2-3 4 0M15 10q2-3 4 0M9 14q3 5 6 0z",
		fill: !1,
		color: "#7ad489"
	},
	blue: {
		path: "M5 10q2-3 4 0M15 10q2-3 4 0M9 14q3 5 6 0z",
		fill: !1,
		color: "#6dc4fc"
	}
}, 
// src/weblab-space/render/enemyArt.ts
U = (e, t) => {
	e.beginPath();
	for (let [n, r] of t) e.lineTo(n, r);
	e.closePath();
}, W = (e, t, n = 3) => {
	e.fillStyle = t, e.fill(), e.strokeStyle = I, e.lineWidth = n, e.stroke();
}, G = (e, t, n, r, i = r, a = I) => {
	e.beginPath(), e.ellipse(t, n, r, i, 0, 0, 7), e.fillStyle = a, e.fill();
}, K = (e, t, n, ...r) => {
	e.beginPath();
	for (let [t, n] of r) e.lineTo(t, n);
	e.lineWidth = t, e.strokeStyle = n, e.stroke();
};
function it(e, t, n, r, i = 0) {
	for (let a of [-1, 1]) G(e, a * n, t, r * 1.15, r * 1.3, "#fff"), G(e, a * n + i * r * .4, t + r * .3, r * .55, r * .65), K(e, r * .62, I, [a * (n + r * 1.35), t - r * 1.75], [a * (n - r * 1.1), t - r * .75]);
}
function at(e, t) {
	let n = t ? 5 : -3;
	for (let r of [-1, 1]) K(e, 3, I, [r * 12, -4], [r * 21, -9 + n * .4], [r * 23, -15 + n * .6]), K(e, 3, I, [r * 13, 4], [r * 23, 5 - n * .4]), K(e, 3, I, [r * 11, 11], [r * 20, 17 + n * .4]), K(e, 2.6, I, [r * 5, 13], [r * 9, 22]), G(e, r * 9, 22, 2.8), G(e, r * 6, -17, 3.4, t ? 6 : 4, "#ffd34d");
	e.beginPath(), e.ellipse(0, 0, 16, 17, 0, 0, 7), W(e, "#ff4d6d"), K(e, 2.4, I, [0, -16], [0, -1]);
	for (let t of [-1, 1]) G(e, t * 8, -8, 2.8, 3.2, "#a81e3e");
	it(e, 5, 6.5, 4);
}
function ot(e, t) {
	let n = [
		[0, 23],
		[-6, 6],
		[-21, -10],
		[-10, -9],
		[-7, -18],
		[0, -12],
		[7, -18],
		[10, -9],
		[21, -10],
		[6, 6]
	], r = t ? 3.5 : -2.5;
	e.globalAlpha = .9, U(e, n.map(([e, t]) => [e + r, t - 1])), e.fillStyle = "#3ff0ff", e.fill(), U(e, n.map(([e, t]) => [e - r, t + 1])), e.fillStyle = "#ff3fa4", e.fill(), e.globalAlpha = 1, U(e, n), W(e, "#ffa63d"), e.fillStyle = "#ffe07e", e.fillRect(-9 + r, -6, 18, 2.6), G(e, 0, 3, 5.6, 5.6, "#fff"), G(e, 0, 4.4, 2.8), K(e, 2.8, I, [-8, -3], [0, 0], [8, -3]);
}
function st(e, t) {
	for (let n of [-1, 1]) U(e, [
		[n * 24, -6],
		[n * 36, -15 + t * 5],
		[n * 35, 2 + t * 3],
		[n * 24, 7]
	]), W(e, "#d9c4ff");
	e.beginPath(), e.roundRect(-27, -18, 54, 37, 4), W(e, "#b78cff"), U(e, [
		[-26, -17],
		[0, 5],
		[26, -17]
	]), W(e, "#d9c4ff"), it(e, 9, 9.5, 4), G(e, 0, -3, 6.5, 6.5, "#ff4d6d"), e.strokeStyle = I, e.lineWidth = 2, e.stroke(), K(e, 2.6, "#fff", [0, -6], [0, -2.6]), G(e, 0, .4, 1.4, 1.4, "#fff");
}
function q(e, t) {
	for (let n of [-1, 1]) G(e, n * 22, -33, 6, t ? 11 : 8, "#ffa63d"), e.beginPath(), e.roundRect(n * 22 - 8, -36, 16, 10, 2), W(e, "#8a93b0");
	e.beginPath(), e.roundRect(-39, -30, 78, 62, 5), W(e, "#f3ecff", 3.6), e.beginPath(), e.roundRect(-39, -30, 78, 17, [
		5,
		5,
		0,
		0
	]), W(e, "#7a4be0", 3.2);
	for (let t of [
		-31,
		-24,
		-17
	]) G(e, t, -21.5, 2.3, 2.3, "#d9c4ff");
	e.beginPath(), e.roundRect(24, -27.5, 12, 12, 2), W(e, "#ff4d6d", 2), K(e, 2.2, "#fff", [27.5, -24], [32.5, -19]), K(e, 2.2, "#fff", [32.5, -24], [27.5, -19]), it(e, 3, 14, 6.5), e.beginPath(), e.moveTo(-12, 22), e.quadraticCurveTo(0, 13, 12, 22), e.closePath(), W(e, "#ff4d6d", 3);
}
function ct(e, t, n) {
	let r = [];
	for (let e = 0; e < 9; e++) {
		let i = e / 9 * 6.283, a = t * (.92 + Math.sin(e * 2.7 + n * 2 + t) * .13);
		r.push([Math.cos(i) * a, Math.sin(i) * a]);
	}
	U(e, r), W(e, n ? "#8494b5" : "#9aa6bf", Math.max(2.6, t * .1)), e.save(), e.clip(), e.globalAlpha = .28, e.fillStyle = "#1b2a52", e.beginPath(), e.arc(-t * .4, -t * .42, t * 1.25, 0, 7), e.rect(t * 2, -t * 2, -t * 4, t * 4), e.fill("evenodd"), e.restore();
	for (let [n, r, i] of [
		[
			-.3,
			-.25,
			.23
		],
		[
			.35,
			.1,
			.17
		],
		[
			-.12,
			.45,
			.13
		]
	]) G(e, n * t, r * t, i * t, i * t * .9, "#5d6c92"), G(e, n * t + i * t * .2, r * t + i * t * .25, i * t * .7, i * t * .6, "#72819f");
}
function J(e, t, n, r) {
	let i = e.createRadialGradient(0, 0, t * .6, 0, 0, t * 2);
	i.addColorStop(0, n + "cc"), i.addColorStop(1, n + "00"), e.fillStyle = i, e.fillRect(-t * 2, -t * 2, t * 4, t * 4), G(e, 0, 0, t, t, n), G(e, 0, 0, t * .55, t * .55, r);
}
var lt = {
	bug: ["#ff4d6d", "#ff8fa3"],
	glitch: [
		"#ffa63d",
		"#3ff0ff",
		"#ff3fa4"
	],
	spam: ["#b78cff", "#d9c4ff"],
	popup: [
		"#7a4be0",
		"#b78cff",
		"#ff4d6d"
	],
	rockS: ["#9aa6bf", "#5d6c92"],
	rockM: ["#9aa6bf", "#5d6c92"],
	rockL: [
		"#9aa6bf",
		"#5d6c92",
		"#72819f"
	]
};
function ut(e) {
	function t(t, n, r, i = "", a = !1) {
		let o = (t) => Math.ceil(t * e), s = () => {
			let e = Object.assign(document.createElement("canvas"), {
				width: o(t),
				height: o(n)
			});
			return {
				c: e,
				g: e.getContext("2d")
			};
		}, c = s();
		c.g.setTransform(e, 0, 0, e, c.c.width / 2, c.c.height / 2), c.g.lineCap = c.g.lineJoin = "round", r(c.g);
		let l = (e) => {
			let t = s();
			return t.g.drawImage(c.c, 0, 0), t.g.globalCompositeOperation = "source-in", t.g.fillStyle = e, t.g.fillRect(0, 0, t.c.width, t.c.height), t.c;
		}, u = a ? l("#fff") : null;
		if (!i) return {
			c: c.c,
			white: u,
			w: t,
			h: n
		};
		let d = s(), f = l(i);
		for (let t = 0; t < 12; t++) {
			let n = t / 12 * 6.283;
			d.g.drawImage(f, Math.cos(n) * 1.7 * e, Math.sin(n) * 1.7 * e);
		}
		return d.g.drawImage(c.c, 0, 0), {
			c: d.c,
			white: u,
			w: t,
			h: n
		};
	}
	let n = (e, n, r, i) => [0, 1].map((a) => t(e, n, (e) => r(e, a), i, !0));
	return {
		enemies: {
			bug: n(62, 62, at, "#ffc2cd"),
			glitch: n(60, 58, ot, "#ffe3bd"),
			spam: n(86, 56, st, "#e9dcff"),
			popup: n(94, 96, q, "#d9c8ff"),
			rockS: n(38, 38, (e, t) => ct(e, 13, t), "#c4cee2"),
			rockM: n(62, 62, (e, t) => ct(e, 23, t), "#c4cee2"),
			rockL: n(96, 96, (e, t) => ct(e, 37, t), "#c4cee2")
		},
		shots: {
			laser: t(22, 46, (e) => {
				let t = e.createLinearGradient(0, -20, 0, 20);
				t.addColorStop(0, "#6dc4fc"), t.addColorStop(1, "#1677f200"), e.fillStyle = t, e.beginPath(), e.roundRect(-6, -19, 12, 40, 6), e.fill(), e.beginPath(), e.roundRect(-2.8, -17, 5.6, 27, 2.8), e.fillStyle = "#fff", e.fill();
			}),
			star: t(34, 34, (e) => {
				J(e, 8, "#6dc4fc", "#fff");
			}),
			orb: t(28, 28, (e) => J(e, 7, "#ff3f7f", "#fff")),
			big: t(50, 50, (e) => J(e, 12, "#ff7a2f", "#ffe9b8")),
			shard: t(40, 24, (e) => {
				let t = e.createRadialGradient(0, 0, 2, 0, 0, 18);
				t.addColorStop(0, "#ff3fd0aa"), t.addColorStop(1, "#ff3fd000"), e.fillStyle = t, e.fillRect(-20, -12, 40, 24), G(e, 0, 0, 12, 5.5, "#ff3fd0"), G(e, 1, 0, 7.5, 2.8, "#fff");
			})
		},
		powers: Object.fromEntries(Object.keys(rt).map((e) => [e, t(48, 48, (t) => function(e, t) {
			let n = rt[t];
			e.beginPath(), e.roundRect(-16, -16, 32, 32, 6), e.strokeStyle = "#fff", e.lineWidth = 9, e.stroke(), W(e, n.color, 4), e.save(), e.translate(-11.5, -11.5), e.scale(.96, .96);
			let r = new Path2D(n.path);
			e.strokeStyle = I, e.lineWidth = n.fill ? 4.5 : 7.5, e.stroke(r), e.strokeStyle = e.fillStyle = "#fff", n.fill ? e.fill(r) : (e.lineWidth = 3.4, e.stroke(r)), e.restore();
		}(t, e))])),
		scale: e
	};
}
var dt = (e, t, n = !1) => e.drawImage(n && t.white ? t.white : t.c, -t.w / 2, -t.h / 2, t.w, t.h), 
// src/weblab-space/render/particles.ts
en = 240, tn = [
	"{",
	"}",
	";",
	"<",
	"/",
	">",
	"0",
	"1",
	"#",
	"="
], nn = "\"Inter Tight Variable\",\"Inter Tight\",system-ui,sans-serif", Y = (e, t) => e + Math.random() * (t - e), 
// src/weblab-space/render/pilot.ts
rn = (e, t, n, r) => e + (t - e) * (1 - Math.exp(-n * r)), 
// src/weblab-space/player.ts
an = () => ({
	dx: 0,
	dy: 0,
	fire: !1,
	follow: !1,
	tx: 0,
	ty: 0
}), on = () => ({
	x: 0,
	y: 0,
	vx: 0,
	vy: 0,
	hp: 5,
	shield: 0,
	safe: 0,
	reload: 0,
	timers: Object.fromEntries(si.map((e) => [e, 0]))
}), sn = (e, t) => {
	e.timers[t] = oi[t];
}, cn = (e) => {
	e.shield = 2;
}, ln = (e) => e.timers.triple > 0 ? 3 : e.timers.double > 0 ? 2 : 1, 
// src/weblab-space/render/ship.ts
un = "#6dc4fc", dn = new Path2D("M0 -60C11 -52 21 -38 26 -20C30 -4 30 14 25 28Q22 38 14 39H-14Q-22 38 -25 28C-30 14 -30 -4 -26 -20C-21 -38 -11 -52 0 -60Z"), er = new Path2D("M0 -60C7.500 -55 14.500 -46.500 19 -37Q0 -28 -19 -37C-14.500 -46.500 -7.500 -55 0 -60Z"), tr = new Path2D("M24 -8L45 14Q49 18 49 24V33Q49 37 45 36L20 33ZM-24 -8L-45 14Q-49 18 -49 24V33Q-49 37 -45 36L-20 33Z"), nr = new Path2D("M34 2.500L45 14Q49 18 49 24V26L30 9ZM-34 2.500L-45 14Q-49 18 -49 24V26L-30 9Z"), rr = new Path2D("M9 36H22L20 45H11ZM-9 36H-22L-20 45H-11Z"), ir = new Path2D("M38.500 -7Q41 -10 43.500 -7V16H38.500ZM-38.500 -7Q-41 -10 -43.500 -7V16H-38.500Z"), ar = new Path2D("M-33 20L-38 24.500L-33 29M33 20L38 24.500L33 29M2 -49L-2 -40"), or = new Path2D("M20 -26L14 -20L18 -14L13 -8M-27 6L-20 9L-22 15L-15 19"), sr = new Path2D();
for (let e of [
	dn,
	tr,
	rr,
	ir
]) sr.addPath(e);
function cr(e, t, n, r, i) {
	for (let [a, o] of [
		[1, "#1677f2"],
		[.68, un],
		[.38, "#fff"]
	]) e.beginPath(), e.moveTo(t - i * a, n), e.quadraticCurveTo(t - i * a, n + r * a * .6, t, n + r * a), e.quadraticCurveTo(t + i * a, n + r * a * .6, t + i * a, n), e.fillStyle = o, e.fill();
}
function lr(e, t, n, r) {
	let i = n.pose.time;
	e.save(), e.rotate(n.bank * .16), e.scale(1 - Math.abs(n.bank) * .1, 1), e.lineJoin = e.lineCap = "round";
	let a = 1 + Math.sin(i * 47) * .12 + Math.sin(i * 31) * .1;
	for (let t of [-15.5, 15.5]) cr(e, t, 43, 26 * n.thrust * a, 6.5);
	if (e.strokeStyle = "#fff", e.lineWidth = 8.5, e.stroke(sr), e.strokeStyle = I, e.lineWidth = 4.6, e.stroke(sr), e.fillStyle = "#c9d6ea", e.fill(rr), e.fillStyle = ln(r) > 1 ? "#ffd34d" : "#dfe8f5", e.fill(ir), e.fillStyle = te, e.fill(tr), e.fillStyle = un, e.fill(nr), e.lineWidth = 2, e.stroke(dn), e.fillStyle = "#fdfefe", e.fill(dn), e.fillStyle = te, e.fill(er), e.stroke(er), e.strokeStyle = "#fff", e.lineWidth = 2.6, e.stroke(ar), e.beginPath(), e.ellipse(0, 1, 23.5, 30, 0, 0, 7), e.fillStyle = "#0d2657", e.fill(), e.strokeStyle = I, e.lineWidth = 2.2, e.stroke(), e.save(), e.translate(0, 1), oe(e, t, n.pose), e.restore(), e.beginPath(), e.ellipse(0, 1, 20, 26.5, 0, 3.5, 4.3), e.strokeStyle = "rgba(255,255,255,.75)", e.lineWidth = 2.6, e.stroke(), r.hp <= 2 && (e.strokeStyle = I, e.lineWidth = 1.8, e.stroke(or)), n.hurt > 0 && (e.globalAlpha = n.hurt * .55, e.fillStyle = "#ff3355", e.fill(sr), e.globalAlpha = 1), n.muzzle > 0) {
		e.globalAlpha = n.muzzle;
		let t = ln(r);
		e.fillStyle = "#fff";
		let i = t === 1 ? [[0, -64]] : t === 2 ? [[-13, -46], [13, -46]] : [
			[0, -64],
			[-22, -34],
			[22, -34]
		];
		for (let [t, r] of i) e.beginPath(), e.ellipse(t, r, 4 + 3 * n.muzzle, 9 * n.muzzle, 0, 0, 7), e.fill();
		e.globalAlpha = 1;
	}
	e.restore(), n.shield > .01 && (e.save(), e.globalAlpha = n.shield * (r.shield === 1 ? .6 + .4 * Math.sin(i * 9) ** 2 : 1), e.scale(.6 + .4 * n.shield + n.ripple * .12, .6 + .4 * n.shield + n.ripple * .12), le(e, 66, i, "#4fe0dc", .12 + n.ripple * .4), e.restore());
}
var ur = {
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
// src/weblab-space/assets/mascots.webp?inline
dr = "data:image/webp;base64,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", 
// src/weblab-space/render/sprites.ts
ei = 26, ti = (e, t) => Object.assign(document.createElement("canvas"), {
	width: Math.ceil(e),
	height: Math.ceil(t)
}), ni = [
	"body",
	"hand",
	"footL",
	"footR",
	"green",
	"blue"
];
async function ri() {
	let e = new Image();
	e.src = dr, await e.decode();
	let t = [], n = e;
	for (let r = 1; r >= .25; r /= 2) {
		let i = ti(e.width * r, e.height * r), a = i.getContext("2d");
		a.imageSmoothingQuality = "high", a.drawImage(n, 0, 0, i.width, i.height), t.push({
			c: i,
			k: r
		}), n = i;
	}
	let r = /* @__PURE__ */ new Map();
	for (let e of ni) {
		let n = ur[e], i = ti((n.w + 56) * .5, (n.h + 56) * .5), a = i.getContext("2d");
		a.scale(.5, .5);
		for (let e = 0; e < 28; e++) {
			let r = e / 28 * Math.PI * 2;
			a.drawImage(t[1].c, n.x / 2, n.y / 2, n.w / 2, n.h / 2, 28 + Math.cos(r) * ei, 28 + Math.sin(r) * ei, n.w, n.h);
		}
		a.globalCompositeOperation = "source-in", a.fillStyle = "#fff", a.fillRect(0, 0, i.width / .5, i.height / .5), r.set(e, i);
	}
	let i = t[0];
	return {
		setScale(e) {
			i = t[e > .5 ? 0 : e > .25 ? 1 : 2];
		},
		part(e, t, n = ur[t].ox, r = ur[t].oy, a = 1) {
			let o = ur[t], s = i.k;
			e.drawImage(i.c, o.x * s, o.y * s, o.w * s, o.h * s, n, r, o.w * a, o.h * a);
		},
		rim(e, t, n = ur[t].ox, i = ur[t].oy) {
			let a = ur[t];
			e.drawImage(r.get(t), n - 28, i - 28, a.w + 56, a.h + 56);
		}
	};
}
// src/weblab-space/render/renderer.ts
var X = [
	"#1677f2",
	"#6dc4fc",
	"#ffffff",
	"#7ad489",
	"#ff9eb0",
	"#ffd34d"
], ii = {
	green: "#7ad489",
	blue: "#6dc4fc"
}, Z = (e, t, n, r) => e + (t - e) * (1 - Math.exp(-n * r)), 
// src/weblab-space/sounds.ts
Q = (e, t, n, r) => e.map((e, i) => ({
	type: "triangle",
	from: e,
	at: i * t,
	length: n,
	volume: r
})), 
// src/weblab-space/style.css?inline
ai = ":host{contain:layout paint style;width:100%;height:100%;display:block;position:relative}*{box-sizing:border-box;margin:0}[hidden]{display:none!important}.game{--ink:#0b1533;--line:#0b0c16;--accent:#1677f2;--sky:#6dc4fc;color:var(--ink);-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none;background:#0a1330;outline:none;font:500 16px/1.4 Inter Tight Variable,Inter Tight,Segoe UI,system-ui,sans-serif;position:absolute;inset:0;overflow:hidden;container:game/size}canvas{opacity:0;width:100%;height:100%;transition:opacity .35s;display:block;position:absolute;inset:0}.loaded canvas{opacity:1}.playing canvas,.fire{touch-action:none}.playing:not(.touch) canvas{cursor:crosshair}button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;background:0 0;border:0}:focus-visible{outline-offset:2px;box-shadow:0 0 0 7px var(--line);outline:3px solid #fff}.btn{border:3px solid var(--line);min-height:48px;box-shadow:0 5px 0 var(--line);background:#fff;padding:10px 22px;font-weight:700;line-height:1.1;transition:transform .12s,box-shadow .12s,background-color .15s,color .15s}.btn:hover{box-shadow:0 7px 0 var(--line);background:#e4f0ff;transform:translateY(-2px)}.btn:active{box-shadow:0 0 0 var(--line);transform:translateY(5px)}.main{color:var(--line);background:#ffd34d;justify-content:center;align-items:center;gap:12px;min-height:60px;padding:12px 34px;font-size:22px;font-weight:800;display:inline-flex}.main:hover{background:#ffe07e}.main svg{width:20px;height:20px;transition:transform .2s}.main:hover svg{transform:translate(4px)}.icon{width:46px;height:46px;min-height:0;box-shadow:0 3px 0 var(--line);flex:none;place-items:center;padding:0;display:grid}.icon:hover{box-shadow:0 5px 0 var(--line)}.icon:active{box-shadow:none;transform:translateY(3px)}.icon svg{width:22px;height:22px}.bar{pointer-events:none;z-index:3;align-items:flex-start;gap:10px;padding:14px;display:flex;position:absolute;inset:0 0 auto}.bar>button,.bar>.lang{pointer-events:auto}.lang{border:3px solid var(--line);box-shadow:0 3px 0 var(--line);background:#fff;display:flex}.lang button{min-width:42px;height:40px;font-size:14px;font-weight:700}.lang button:hover{background:#e4f0ff}.lang [aria-pressed=true]{background:var(--ink);color:#fff}.outlined{paint-order:stroke fill;-webkit-text-stroke:6px var(--line);stroke-linejoin:round}.pauseButton{z-index:3;position:absolute;top:14px;right:14px}.hud{color:#fff;font-variant-numeric:tabular-nums;pointer-events:none;font-weight:800}.hud>*{z-index:2;position:absolute}.side{-webkit-text-stroke-width:5px;font-size:19px;line-height:1.25;top:15px;left:14px}.side .hi{color:#cfe4ff;font-size:14px}.score{text-align:center;inset:12px 0 auto}.points{letter-spacing:-.02em;-webkit-text-stroke-width:9px;font-size:50px;line-height:.95}.points.gold{color:#ffd34d}.hearts{gap:3px;margin-top:7px;display:inline-flex}.hearts svg{fill:#ff4d6d;width:23px;height:21px;stroke:var(--line);stroke-width:5px;paint-order:stroke;stroke-linejoin:round;transition:fill .2s,transform .25s;overflow:visible}.hearts .lost{fill:#33406b;transform:scale(.82)}.hearts.bump{animation:.4s pop}.hearts.low{animation:.8s infinite beat}.chips{gap:7px;padding:0;list-style:none;display:grid;top:66px;left:14px}.chips li{background:var(--c);border:3px solid var(--line);width:36px;padding:3px 3px 4px;animation:.35s pop;box-shadow:0 0 0 2px #fff}.chips svg{fill:none;stroke:#fff;stroke-width:3.4px;stroke-linecap:round;stroke-linejoin:round;width:24px;height:24px;filter:drop-shadow(0 1px 0 var(--line));display:block}.chips svg.fill{fill:#fff;stroke:none}.chips i{background:var(--line);transform-origin:0;height:4px;margin-top:2px;display:block}.combo{color:#ffd34d;-webkit-text-stroke-width:7px;font-size:32px;line-height:1;top:68px;right:16px}.combo.pop{animation:.4s pop}.boss{text-align:center;width:min(400px,62cqw);animation:.4s pop;top:104px;left:50%;translate:-50%}.boss b{-webkit-text-stroke-width:5px;font-size:16px;line-height:1.1}.meter{border:3px solid var(--line);background:#33406b;height:14px;margin-top:2px;overflow:hidden;box-shadow:0 0 0 2px #fff}.meter i{transform-origin:0;background:linear-gradient(#ff7d95,#ff3557);height:100%;transition:transform .12s;display:block}.fire{z-index:3;color:#fff;width:88px;height:88px;box-shadow:0 0 0 4px var(--line), 0 9px 0 var(--line);background:#1677f29e;border:4px solid #fff;border-radius:50%;place-items:center;padding:0;transition:transform 80ms,box-shadow 80ms,background-color 80ms;display:grid;position:absolute;bottom:max(22px,3.5cqh);right:max(18px,4cqw)}.fire:before{content:\"\";border-radius:50%;position:absolute;inset:-22px}.fire svg{pointer-events:none;width:46px;height:46px}.fire.held{box-shadow:0 0 0 4px var(--line), 0 3px 0 var(--line);background:#1677f2f2;transform:translateY(6px)}.game:not(.touch) .fire{display:none}.toast{color:#fff;text-align:center;pointer-events:none;white-space:nowrap;opacity:0;z-index:2;-webkit-text-stroke-width:9px;font-size:clamp(34px,9cqmin,64px);font-weight:800;line-height:1.05;position:absolute;top:30%;left:50%;translate:-50%}.toast b,.toast span{font-weight:800;display:block}.toast span{color:#bfe2ff;margin-top:8px;font-size:.46em}.toast[data-tone=alarm] b{color:#ff5c78}.toast[data-tone=gold] b{color:#ffd34d}.toast.show{animation:1.9s both toast}.count{color:#fff;pointer-events:none;-webkit-text-stroke-width:14px;z-index:2;place-items:center;font-size:120px;font-weight:800;display:grid;position:absolute;inset:0}.count span{animation:.5s pop}.screen{z-index:2;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .28s,visibility 0s .28s;display:flex;position:absolute;inset:0}.screen.on{opacity:1;visibility:visible;transition:opacity .28s}.screen.on>*{pointer-events:auto}.start{align-items:center;padding:70px 6cqw 40px}.start>div{width:46cqw;max-width:560px;transition:transform .35s cubic-bezier(.2,.8,.2,1);transform:translate(-60px)}.start.on>div{transform:none}h1{letter-spacing:-.035em;color:#fff;-webkit-text-stroke-width:clamp(9px, 1.7cqw, 18px);filter:drop-shadow(0 6px 0 var(--line));font-size:clamp(46px,11.5cqw,128px);font-weight:800;line-height:.88}h1 span{display:block}h1 em{color:var(--sky);font-style:normal}.tag{color:#fff;text-shadow:0 1px 6px #050d248c;max-width:22em;margin:22px 0 20px;font-size:clamp(16px,2.1cqw,20px);font-weight:600}.go{flex-wrap:wrap;align-items:center;gap:20px;display:flex}.bestline{color:#fff;font-variant-numeric:tabular-nums;-webkit-text-stroke-width:5px;font-size:20px;font-weight:800}.keys{color:#fff;text-shadow:0 1px 6px #050d2499;flex-wrap:wrap;gap:8px 18px;margin-top:24px;padding:0;font-size:15px;font-weight:600;list-style:none;display:flex}.keys li{align-items:center;gap:6px;display:flex}kbd{font:inherit;text-align:center;min-width:28px;color:var(--ink);text-shadow:none;border:2px solid var(--line);box-shadow:0 2px 0 var(--line);background:#fff;padding:3px 7px;font-size:13px;font-weight:700}.game:not(.touch) .forTouch,.touch .forKeys{display:none}.shade{background:#050d2480;justify-content:center;align-items:center}.card{border:4px solid var(--line);box-shadow:0 9px 0 var(--line);text-align:center;background:#fff;width:min(390px,100cqw - 32px);max-height:calc(100cqh - 24px);padding:26px 30px 30px;transition:transform .38s cubic-bezier(.2,1.35,.4,1);overflow:auto;transform:translateY(40px)scale(.94)}.on>.card{transform:none}.card h2{letter-spacing:-.025em;font-size:34px;font-weight:800;line-height:1.05}.actions{gap:14px;margin-top:22px;display:grid}.pair{gap:12px;display:flex}.pair>*{flex:1}.final{letter-spacing:-.03em;font-variant-numeric:tabular-nums;color:var(--accent);margin-top:10px;font-size:76px;font-weight:800;line-height:1}.isRecord .final{animation:1s 2 glow}.sub{color:#5a6480;font-weight:600}.sub b{color:var(--ink);font-variant-numeric:tabular-nums}.badge{border:3px solid var(--line);background:#ffd34d;margin-top:12px;padding:6px 14px;font-weight:800;animation:.6s pop;display:inline-block}.over,.light{background:linear-gradient(#050d241a,#050d2473)}.card dl{border:2px solid #d9e2f2;border-width:2px 0;margin-top:16px;display:flex}.card dl>div{flex:1;padding:9px 6px}.card dl>div+div{border-left:2px solid #d9e2f2}.card dt{color:#5a6480;font-size:14px;font-weight:600}.card dd{font-variant-numeric:tabular-nums;font-size:22px;font-weight:800;line-height:1.2}.switches{gap:8px;margin-top:18px;display:grid}.switches button{background:#eef4fc;justify-content:space-between;align-items:center;min-height:44px;padding:6px 12px;font-weight:700;display:flex}.switches button:hover{background:#dfebfb}.switches i{border:2px solid var(--line);color:#5a6480;background:#fff;min-width:74px;padding:4px 10px;font-size:14px;font-style:normal}.switches [aria-checked=true] i{background:var(--accent);color:#fff}.card :focus-visible{outline-color:var(--accent);box-shadow:none;outline-offset:3px}.won{color:#fff;align-items:center;padding:24px 6cqw}.won>div{width:44cqw;max-width:500px}.won h2{letter-spacing:-.035em;color:#ffd34d;-webkit-text-stroke-width:clamp(9px, 1.5cqw, 16px);filter:drop-shadow(0 6px 0 var(--line));font-size:clamp(48px,9.5cqw,104px);font-weight:800;line-height:.95}.won.on h2{animation:.7s pop}.won .badge{color:var(--line)}.results{-webkit-text-stroke-width:5px;gap:28px;margin-top:18px;display:flex}.results b{font-variant-numeric:tabular-nums;font-size:42px;font-weight:800;line-height:1;display:block}.results span{font-size:15px;font-weight:700}.won .tag{margin:16px 0 0}.won .actions{max-width:380px}.won .btn:not(.main){color:var(--ink)}.sr{clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}@keyframes pop{0%{transform:scale(.6)}45%{transform:scale(1.28)}to{transform:scale(1)}}@keyframes beat{50%{transform:scale(1.12)}}@keyframes glow{50%{transform:scale(1.12)}}@keyframes toast{0%{opacity:0;transform:scale(.5)}14%{opacity:1;transform:scale(1.12)}24%,74%{opacity:1;transform:scale(1)}to{opacity:0;transform:translateY(-24px)}}@container game (aspect-ratio<1.05){.start{padding:0}.start>div{text-align:center;width:auto;max-width:none;position:absolute;inset:0;transform:none}h1{font-size:clamp(44px,min(19cqw,12cqh),120px);position:absolute;inset:84px 0 auto}.tag{display:none}.go{flex-direction:column;gap:clamp(10px,2.4cqh,18px);position:absolute;inset:72cqh 16px auto}.go .main{min-width:min(280px,80cqw)}.keys{justify-content:center;margin:0;position:absolute;inset:auto 12px max(14px,4cqh)}.won{text-align:center;padding:0}.won>div{width:auto;max-width:none;position:absolute;inset:0}.won h2{font-size:min(17cqw,11cqh);position:absolute;inset:5cqh 0 auto}.won .badge{white-space:nowrap;position:absolute;top:calc(5cqh + min(17cqw,11cqh));left:50%;translate:-50%}.results{justify-content:center;margin:0;position:absolute;inset:65cqh 16px auto}.results b{font-size:34px}.won .tag{display:none}.won .actions{max-width:360px;margin:0 auto;position:absolute;inset:auto 16px max(20px,3.5cqh)}}@container game (aspect-ratio<1.05) and (height<520px){h1{font-size:min(15cqw,11cqh);top:62px}h1 span{display:inline}.go{flex-direction:row;justify-content:center;top:71cqh}.go .main{min-width:0}}@container game (aspect-ratio<1.05) and (height<620px){.card{padding:14px 20px 18px}.final{margin-top:4px;font-size:50px}.badge{margin-top:6px}.card dl,.switches{margin-top:10px}.card dl>div{padding:4px 6px}.actions{gap:12px;margin-top:14px}.results{top:60cqh}.results b{font-size:28px}}@container game (width<520px){.side{font-size:16px}.side .hi{font-size:12px}.points{-webkit-text-stroke-width:8px;font-size:40px}}@container game (width<385px){.points{-webkit-text-stroke-width:7px;font-size:29px;line-height:1.15}.side{left:10px}.side .hi{font-size:11px;line-height:1.7}.hearts svg{width:20px;height:18px}}@container game (aspect-ratio>=1.05) and (height<460px){.bar{padding:10px}.start{padding:66px 4cqw 12px}.start>div{width:50cqw}h1{white-space:nowrap;font-size:min(8.4cqw,22cqh)}h1 span{display:inline}.tag{margin:12px 0;font-size:15px;line-height:1.25}.keys{gap:6px 12px;margin-top:14px;font-size:14px}.main{min-height:50px;padding:8px 26px;font-size:19px}.score{justify-content:center;align-items:center;gap:14px;display:flex;top:10px}.points{font-size:36px}.hearts{margin:0}.side{top:9px}.chips{top:58px}.combo{top:66px}.boss{top:54px}.pauseButton{top:10px}.toast{top:26%}.fire{bottom:26px;right:26px}.switches{grid-template-columns:1fr 1fr;margin-top:10px}.switches i{min-width:0}.card dl{margin-top:8px}.card dl>div{justify-content:center;align-items:baseline;gap:8px;padding:3px 6px;display:flex}.card dd{font-size:18px}.won h2{font-size:min(9cqw,22cqh)}.won .tag{display:none}.results b{font-size:28px}.results,.won .badge{margin-top:8px}.card{width:min(520px,100cqw - 24px);padding:14px 22px 20px}.card h2{font-size:26px}.final{margin-top:2px;font-size:50px}.badge{margin-top:4px;padding:3px 12px}.actions{gap:12px;margin-top:12px}}@container game (aspect-ratio>=1.05) and (height<380px){.card{padding:10px 18px 16px}.card h2{vertical-align:middle;font-size:22px;display:inline-block}.card .badge{vertical-align:middle;margin:0 0 0 10px;font-size:14px}.final{font-size:40px}.card .btn{min-height:42px}.tag{display:none}.go{margin-top:16px}.keys{margin-top:12px}}@media (prefers-reduced-motion:reduce){*,:before,:after{transition-duration:.01ms!important}.isRecord .final,.hearts.low{animation:none}}", 
// src/weblab-space/ui.ts
e = (e, t = !1) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="${t ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`, t = "<path d=\"M9 18V5.500l10-2V16\"/><circle cx=\"6.500\" cy=\"18\" r=\"2.500\"/><circle cx=\"16.500\" cy=\"16\" r=\"2.500\"/>", $ = {
	play: e("<path d=\"M7 4l13 8-13 8z\"/>", !0),
	pause: e("<path d=\"M8 5v14M16 5v14\" stroke-width=\"5\"/>"),
	back: e("<path d=\"M19 12H5M11 5l-7 7 7 7\"/>"),
	sound: e("<path d=\"M4 9.5v5h4l5 4.5V5L8 9.5z\"/><path d=\"M16.5 9a4.5 4.5 0 010 6M19 6.5a8 8 0 010 11\"/>"),
	mute: e("<path d=\"M4 9.5v5h4l5 4.5V5L8 9.5z\"/><path d=\"M17 9.5l5 5M22 9.5l-5 5\"/>"),
	music: e(t),
	musicOff: e(t + "<path d=\"M3 3l18 18\"/>"),
	fire: e("<path d=\"M12 2.500v6M12 15.500v6M2.500 12h6M15.500 12h6\"/><circle cx=\"12\" cy=\"12\" r=\"6.500\"/>")
}, ci = `
<div class="game" tabindex="-1" role="application">
  <canvas aria-hidden="true"></canvas>
  <div class="bar" data-id="bar">
    <button class="btn icon" data-id="exit" data-label="games">${$.back}</button>
    <button class="btn icon" data-id="sound"></button>
    <button class="btn icon" data-id="music"></button>
    <div class="lang" data-id="lang"><button data-lang="sq" lang="sq">SQ</button><button data-lang="en" lang="en">EN</button></div>
  </div>
  <div class="hud" data-id="hud" hidden>
    <div class="side outlined"><div data-id="level"></div><div class="hi" data-id="hiLine"><span data-text="best"></span> <span data-id="hi">0</span></div></div>
    <div class="score">
      <div class="points outlined" data-id="points">0</div>
      <div class="hearts" data-id="hearts" role="img">${"<svg viewBox=\"0 0 24 22\" aria-hidden=\"true\"><path d=\"M12 20C4 14 2 10.500 2 7a5 5 0 0110-1.500A5 5 0 0122 7c0 3.500-2 7-10 13z\"/></svg>".repeat(5)}</div>
    </div>
    <ul class="chips" data-id="chips">${si.map((e) => {
	let t = rt[e];
	return `<li data-chip="${e}" hidden style="--c:${t.color}"><svg viewBox="0 0 24 24" aria-hidden="true" ${t.fill ? "class=\"fill\"" : ""}><path d="${t.path}"/></svg><i></i></li>`;
}).join("")}</ul>
    <div class="combo outlined" data-id="combo" hidden></div>
    <div class="boss" data-id="boss" hidden><b class="outlined" data-id="bossName"></b><div class="meter"><i data-id="bossBar"></i></div></div>
  </div>
  <button class="btn icon pauseButton" data-id="pause" data-label="pause" hidden>${$.pause}</button>
  <button class="fire" data-id="fire" data-label="fire" tabindex="-1" hidden>${$.fire}</button>
  <div class="toast outlined" data-id="toast"><b></b><span></span></div>
  <div class="count outlined" data-id="count" hidden></div>

  <section class="screen start" data-id="start"><div>
    <h1 class="outlined" aria-label="WebLab Space"><span>Web<em>Lab</em></span> <span>Space</span></h1>
    <p class="tag" data-text="tagline"></p>
    <div class="go">
      <button class="btn main" data-id="play"><span data-text="play"></span>${$.play}</button>
      <p class="bestline outlined" data-id="startBest" hidden><span data-text="best"></span> <span data-id="startBestValue"></span></p>
    </div>
    <ul class="keys">
      <li class="forKeys"><kbd>WASD</kbd><kbd>←↑↓→</kbd> <span data-text="move"></span></li>
      <li class="forKeys"><kbd>Space</kbd> <span data-text="fire"></span></li>
      <li class="forKeys"><kbd data-text="mouse"></kbd> <span data-text="mouseHelp"></span></li>
      <li class="forKeys"><kbd>Esc</kbd> <span data-text="pause"></span></li>
      <li class="forTouch"><kbd data-text="drag"></kbd> <span data-text="move"></span></li>
      <li class="forTouch"><kbd data-text="button"></kbd> <span data-text="fire"></span></li>
    </ul>
  </div></section>

  <section class="screen shade" data-id="paused"><div class="card" role="dialog" data-label="paused">
    <h2 data-text="paused"></h2>
    <div class="switches">
      <button data-id="sound2" role="switch"><span data-text="sound"></span><i></i></button>
      <button data-id="music2" role="switch"><span data-text="music"></span><i></i></button>
      <button class="forTouch" data-id="auto" role="switch"><span data-text="auto"></span><i></i></button>
    </div>
    <div class="actions">
      <button class="btn main" data-id="resume"><span data-text="resume"></span>${$.play}</button>
      <div class="pair"><button class="btn" data-id="restart" data-text="restart"></button><button class="btn" data-id="exit2" data-text="games"></button></div>
    </div>
  </div></section>

  <section class="screen shade light" data-id="cleared"><div class="card" role="dialog">
    <h2 data-id="clearedTitle"></h2>
    <p class="final" data-id="earned">0</p>
    <p class="sub" data-text="earned"></p>
    <dl><div><dt data-text="kills"></dt><dd data-id="clearedKills"></dd></div><div><dt data-text="bonus"></dt><dd data-id="clearedBonus"></dd></div></dl>
    <div class="actions"><button class="btn main" data-id="next"><span data-text="next"></span>${$.play}</button></div>
  </div></section>

  <section class="screen won" data-id="victory"><div>
    <h2 class="outlined" data-text="victory"></h2>
    <p class="badge" data-id="wonBadge" data-text="record" hidden></p>
    <div class="results outlined"><p><b data-id="wonScore">0</b><span data-text="score"></span></p><p><b data-id="wonKills">0</b><span data-text="kills"></span></p></div>
    <p class="tag" data-text="victoryText"></p>
    <div class="actions">
      <button class="btn main" data-id="endless"><span data-text="endless"></span>${$.play}</button>
      <div class="pair"><button class="btn" data-id="wonRestart" data-text="restart"></button><button class="btn" data-id="exit4" data-text="games"></button></div>
    </div>
  </div></section>

  <section class="screen shade over" data-id="over"><div class="card" role="dialog" data-label="over">
    <h2 data-text="over"></h2>
    <p class="badge" data-id="badge" data-text="record" hidden></p>
    <p class="final" data-id="final">0</p>
    <p class="sub"><span data-text="best"></span> <b data-id="finalBest">0</b></p>
    <dl><div><dt data-text="reached"></dt><dd data-id="overLevel"></dd></div><div><dt data-text="kills"></dt><dd data-id="overKills"></dd></div></dl>
    <div class="actions">
      <button class="btn main" data-id="again"><span data-text="again"></span>${$.play}</button>
      <div class="pair"><button class="btn" data-id="share" data-text="share"></button><button class="btn" data-id="exit3" data-text="games"></button></div>
    </div>
  </div></section>
  <p class="sr" role="status" data-id="live"></p>
</div>`, li = [
	"start",
	"paused",
	"cleared",
	"victory",
	"over"
], ui = [
	"pause",
	"play",
	"resume",
	"restart",
	"again",
	"share",
	"next",
	"endless",
	"auto"
];
// src/weblab-space/collision.ts
function di(e, t, n, r) {
	let i = Math.abs(n - e.y);
	if (e.hw > 0) {
		if (i > e.hh + r) return !1;
		let n = Math.abs(t - e.x);
		return n > e.hw + r ? !1 : n <= e.hw || i <= e.hh || (n - e.hw) ** 2 + (i - e.hh) ** 2 <= r * r;
	}
	let a = e.r + r;
	if (i > a) return !1;
	let o = t - e.x;
	return o * o + i * i <= a * a;
}
// src/weblab-space/levels.ts
var ea = [
	{
		waves: [
			[
				1.2,
				"bug",
				"row",
				3
			],
			[
				3.2,
				"bug",
				"row",
				4
			],
			[
				3.4,
				"bug",
				"vee",
				5
			],
			[
				4,
				"bug",
				"sides",
				6
			],
			[
				3.6,
				"bug",
				"stream",
				6
			],
			[
				3.6,
				"rockS",
				"scatter",
				5
			],
			[
				3.4,
				"bug",
				"vee",
				7
			],
			[
				4,
				"bug",
				"sides",
				8
			],
			[
				3.6,
				"glitch",
				"row",
				2
			],
			[
				3,
				"bug",
				"row",
				5
			]
		],
		gifts: {
			2: "double",
			6: "rapid"
		},
		boss: null
	},
	{
		waves: [
			[
				1.2,
				"rockS",
				"scatter",
				6
			],
			[
				3,
				"rockM",
				"scatter",
				4
			],
			[
				3.4,
				"bug",
				"vee",
				5
			],
			[
				2.6,
				"rockL",
				"scatter",
				2
			],
			[
				3.8,
				"glitch",
				"row",
				3
			],
			[
				2.8,
				"rockM",
				"scatter",
				6
			],
			[
				3.4,
				"bug",
				"sides",
				8
			],
			[
				2.8,
				"rockL",
				"scatter",
				3
			],
			[
				3.6,
				"glitch",
				"stream",
				5
			],
			[
				3,
				"rockS",
				"scatter",
				9
			]
		],
		gifts: {
			1: "green",
			4: "triple",
			7: "shield"
		},
		boss: "megabug"
	},
	{
		waves: [
			[
				1.2,
				"bug",
				"vee",
				7
			],
			[
				3.2,
				"spam",
				"row",
				2
			],
			[
				4,
				"glitch",
				"row",
				4
			],
			[
				3.4,
				"popup",
				"row",
				1
			],
			[
				3.4,
				"bug",
				"sides",
				8
			],
			[
				3.4,
				"spam",
				"row",
				3
			],
			[
				4.2,
				"glitch",
				"stream",
				6
			],
			[
				3,
				"bug",
				"stream",
				8
			],
			[
				3.2,
				"popup",
				"row",
				2
			],
			[
				4,
				"spam",
				"vee",
				3
			],
			[
				3.4,
				"glitch",
				"row",
				5
			]
		],
		gifts: {
			1: "blue",
			5: "triple",
			8: "health"
		},
		boss: null
	},
	{
		waves: [
			[
				1.2,
				"glitch",
				"vee",
				5
			],
			[
				2.8,
				"bug",
				"sides",
				10
			],
			[
				3,
				"popup",
				"row",
				2
			],
			[
				3.6,
				"rockL",
				"scatter",
				3
			],
			[
				2.6,
				"spam",
				"vee",
				4
			],
			[
				4,
				"glitch",
				"stream",
				8
			],
			[
				2.8,
				"bug",
				"vee",
				9
			],
			[
				2.8,
				"popup",
				"vee",
				3
			],
			[
				4.4,
				"rockM",
				"scatter",
				7
			],
			[
				2.6,
				"spam",
				"row",
				4
			],
			[
				3.8,
				"glitch",
				"row",
				6
			]
		],
		gifts: {
			1: "triple",
			4: "green",
			7: "rapid",
			10: "shield"
		},
		boss: "error404"
	},
	{
		waves: [
			[
				1.2,
				"bug",
				"vee",
				9
			],
			[
				3,
				"spam",
				"row",
				4
			],
			[
				3.8,
				"glitch",
				"stream",
				8
			],
			[
				3,
				"popup",
				"row",
				2
			]
		],
		gifts: {
			1: "triple",
			2: "health",
			3: "blue"
		},
		boss: "cube"
	}
], ta = [
	"megabug",
	"error404",
	"cube"
], na = [
	"bug",
	"glitch",
	"spam",
	"popup",
	"rockM",
	"rockL",
	"bug",
	"glitch"
], ra = {
	bug: 8,
	glitch: 5,
	spam: 3,
	popup: 2,
	rockS: 9,
	rockM: 6,
	rockL: 3
}, ia = [
	"row",
	"vee",
	"stream",
	"sides"
], aa = [
	"triple",
	"rapid",
	"shield",
	"green",
	"blue",
	"health"
];
function oa(e, t) {
	if (e <= 5) return ea[e - 1];
	let n = e - 5, r = (e) => e[Math.floor(t() * e.length)], i = [];
	for (let e = 0; e < 10; e++) {
		let e = r(na), t = e.startsWith("rock") ? "scatter" : r(e === "bug" || e === "glitch" ? ia : ["row", "vee"]);
		i.push([
			Math.max(2.1, 3.3 - n * .1),
			e,
			t,
			Math.min(ra[e] * 2, Math.round(ra[e] * (1 + n * .08)))
		]);
	}
	return {
		waves: i,
		gifts: {
			1: r(aa),
			4: r(aa),
			7: r(aa)
		},
		boss: n % 2 ? null : ta[(n / 2 - 1) % 3]
	};
}
// src/weblab-space/powerups.ts
var sa = () => Array.from({ length: 8 }, () => ({
	on: !1,
	kind: "score",
	x: 0,
	y: 0,
	age: 0
}));
function ca(e, t, n, r) {
	let i = e.find((e) => !e.on);
	i && Object.assign(i, {
		on: !0,
		kind: t,
		x: n,
		y: r,
		age: 0
	});
}
var la = (e, t) => e >= 9 || e > 2 && t() < .07;
function ua(e, t) {
	let n = e.timers, r = [
		["health", e.hp <= 2 ? 6 : e.hp < 5 ? 2 : 0],
		["shield", e.shield ? 0 : 2],
		["double", n.double > 4 || n.triple > 4 ? 0 : 3],
		["triple", n.triple > 4 ? 0 : 2],
		["rapid", n.rapid > 4 ? 0 : 2],
		["green", n.green > 0 ? 0 : 1],
		["blue", n.blue > 0 ? 0 : 1],
		["score", 1.5]
	], i = t() * r.reduce((e, [, t]) => e + t, 0);
	for (let [e, t] of r) if ((i -= t) < 0) return e;
	return "score";
}
// src/weblab-space/world.ts
function da(e = Math.random) {
	let t = oa(1, e), n = 0, s = 0, c = !1, l = 0, u = 0, d = 0, f = !1, p = {
		left: 30,
		right: 0,
		top: 0,
		bottom: 0
	}, m = {
		rand: e,
		w: 480,
		h: 720,
		inset: 90,
		foot: 56,
		phase: "idle",
		since: 0,
		time: 0,
		level: 1,
		hard: o(1),
		score: 0,
		levelStart: 0,
		kills: 0,
		levelKills: 0,
		bosses: 0,
		combo: 0,
		comboLeft: 0,
		controls: an(),
		ship: on(),
		entering: 0,
		shots: g(110),
		foeShots: g(240),
		enemies: S(),
		pending: [],
		pickups: sa(),
		boss: M(),
		guard: {
			x: 0,
			y: 0
		},
		mate: {
			x: 0,
			y: 0,
			reload: 0
		},
		events: [],
		emit(e) {
			m.events.push(e);
		},
		get multiplier() {
			return Math.min(5, 1 + Math.floor(m.combo / 6));
		},
		get homeY() {
			return m.h - m.foot - 90;
		},
		resize(e, t, n, r) {
			let i = m.ship, a = e / m.w;
			i.x *= a, i.y = Math.min(i.y * (t / m.h), t);
			for (let e of m.enemies) e.x *= a, e.ax *= a;
			for (let e of m.pickups) e.x *= a;
			for (let e of [m.shots, m.foeShots]) for (let t of e.items) t.x *= a;
			for (let e of m.pending) e.x *= a;
			m.boss.x *= a, m.controls.follow = !1, Object.assign(m, {
				w: e,
				h: t,
				inset: n,
				foot: r
			}), Object.assign(p, {
				right: e - 30,
				top: n + 60,
				bottom: t - r
			});
		},
		start(e, t = 1) {
			m.score = m.kills = m.bosses = m.combo = m.comboLeft = l = 0, d = e, f = e === 0, function(e) {
				e.hp = 5, e.shield = e.safe = e.reload = e.vx = e.vy = 0;
				for (let t of si) e.timers[t] = 0;
			}(m.ship), m.ship.x = m.w / 2, m.begin(t);
		},
		begin(r) {
			m.level = r, m.hard = o(r), t = oa(r, e), m.phase = "play", m.since = n = s = m.levelKills = 0, m.levelStart = m.score, c = !1, m.boss.on = !1, m.pending.length = 0;
			for (let e of m.enemies) e.on = !1;
			for (let e of m.pickups) e.on = !1;
			b(m.shots), b(m.foeShots), m.ship.y = m.h + 90, m.ship.vx = m.ship.vy = 0, m.ship.safe = 1.6, m.entering = .9, m.controls.follow = !1, m.emit({
				type: "level",
				level: r
			});
		},
		next() {
			m.begin(m.level + 1);
		},
		step(i) {
			if (m.phase === "idle") return;
			m.time += i, m.since += i;
			let o = m.ship, l = m.phase !== "dead";
			o.safe = Math.max(0, o.safe - i), m.phase === "clear" ? (o.x += (m.w / 2 - o.x) * (1 - Math.exp(-3 * i)), o.vx = (m.w / 2 - o.x) * 3, m.since < 1 ? o.y += (m.homeY - o.y) * (1 - Math.exp(-3 * i)) : o.y > -300 && (o.y -= (m.since - 1) * 1500 * i), o.vy = m.since < 1 ? 0 : -600) : l && (m.entering > 0 ? (m.entering -= i, o.y += (m.homeY - o.y) * (1 - Math.exp(-6 * i)), o.vy = -200) : function(e, t, n, r) {
				let i = e.x, a = e.y;
				if (t.follow) {
					t.tx = Math.max(n.left, Math.min(n.right, t.tx)), t.ty = Math.max(n.top, Math.min(n.bottom, t.ty));
					let o = t.tx - e.x, s = t.ty - e.y, c = Math.hypot(o, s), l = Math.min(c * (1 - Math.exp(-26 * r)), 1300 * r);
					c > .01 && (e.x += o / c * l, e.y += s / c * l), e.vx = (e.x - i) / r, e.vy = (e.y - a) / r;
				} else {
					let n = t.dx && t.dy ? Math.SQRT1_2 : 1, i = 1 - Math.exp(-16 * r);
					e.vx += (t.dx * n * 430 - e.vx) * i, e.vy += (t.dy * n * 430 - e.vy) * i, e.x += e.vx * r, e.y += e.vy * r;
				}
				e.x = Math.max(n.left, Math.min(n.right, e.x)), e.y = Math.max(n.top, Math.min(n.bottom, e.y));
			}(o, m.controls, p, i), function(e, t, n, r) {
				if (e.reload = Math.max(0, e.reload - r), !n || e.reload > 0) return !1;
				e.reload = e.timers.rapid > 0 ? .105 : .19;
				let i = ln(e), a = -860;
				return i === 2 ? (_(t, "laser", e.x - 13, e.y - 34, 0, a), _(t, "laser", e.x + 13, e.y - 34, 0, a)) : _(t, "laser", e.x, e.y - 48, 0, a), i === 3 && (_(t, "laser", e.x - 22, e.y - 26, -120, a), _(t, "laser", e.x + 22, e.y - 26, 120, a)), !0;
			}(o, m.shots, m.controls.fire && m.entering <= 0, i) && m.emit({ type: "shot" }), function(e) {
				let t = m.ship, n = t.timers;
				for (let t of si) n[t] > 0 && (n[t] -= e) <= 0 && (n[t] = 0, m.emit({
					type: "expired",
					kind: t
				}));
				let r = m.time * 3.4;
				m.guard.x = t.x + Math.cos(r) * 62, m.guard.y = t.y - 6 + Math.sin(r) * 54, m.mate.x += (t.x + (t.x > m.w - 90 ? -64 : 64) - m.mate.x) * (1 - Math.exp(-7 * e)), m.mate.y += (t.y + 14 - m.mate.y) * (1 - Math.exp(-7 * e)), n.blue > 0 && (m.mate.reload -= e) <= 0 && C(m.mate.x, m.mate.y) && (m.mate.reload = .5, _(m.shots, "star", m.mate.x, m.mate.y - 20, 0, -420));
				for (let t of m.shots.items) {
					if (!t.on || t.kind !== "star") continue;
					let n = C(t.x, t.y);
					n && y(t, n.x, n.y, 7, e), t.age > 3 && (t.on = !1);
				}
			}(i), m.combo && (m.comboLeft -= i) <= 0 && (m.combo = 0)), m.phase === "play" && function(i) {
				if (n += i, s < t.waves.length && n >= t.waves[s][0]) {
					n = 0, T(m, t.waves[s]);
					let r = t.gifts[s];
					r && ca(m.pickups, r, m.w * (.25 + e() * .5), -30), s++;
				}
				for (let e = m.pending.length - 1; e >= 0; e--) {
					let t = m.pending[e];
					(t.in -= i) > 0 || (w(m, t.kind, t.x, t.y, t.vx), m.pending[e] = m.pending[m.pending.length - 1], m.pending.pop());
				}
				if (s < t.waves.length || m.pending.length) return;
				for (let e of m.enemies) if (e.on) return;
				if (t.boss && !c) return n < 1.5 ? void 0 : (c = !0, u = 9, function(e, t) {
					let n = e.boss, i = r[t];
					Object.assign(n, M(), {
						on: !0,
						kind: t,
						hw: i.hw,
						hh: i.hh,
						phases: i.phases,
						x: e.w / 2,
						y: -i.hh - 40,
						arriving: !0,
						rest: 1
					}), n.hp = n.max = Math.round(i.hp * e.hard.tough);
				}(m, t.boss), m.emit({
					type: "boss",
					kind: t.boss
				}));
				if (m.boss.on || n < 1) return;
				let o = a(m.level, m.ship.hp);
				h(o), m.ship.hp = Math.min(5, m.ship.hp + 1), m.phase = "clear", m.since = 0, b(m.foeShots), m.emit({
					type: "clear",
					level: m.level,
					bonus: o
				});
			}(i), v(m.shots, i, m.w, m.h), v(m.foeShots, i, m.w, m.h);
			for (let e of m.enemies) e.on && O(m, e, i);
			m.boss.on && function(t) {
				let r = m.boss;
				if (function(e, t, n) {
					if (t.age += n, t.flash = Math.max(0, t.flash - n), t.homeY = e.inset + 40 + t.hh + j[t.kind], t.dying > 0) t.dying = t.dying > n ? t.dying - n : -1, t.y += 14 * n;
					else if (t.arriving) t.y += (t.homeY - t.y) * (1 - Math.exp(-1.9 * n)), t.homeY - t.y < 3 && (t.arriving = !1);
					else {
						if (t.attack !== "charge") {
							t.sway += n * (t.attack === "beams" ? .32 : .75 + t.phase * .18);
							let r = Math.max(0, e.w / 2 - t.hw - 14);
							t.x += (e.w / 2 + Math.sin(t.sway) * r - t.x) * (1 - Math.exp(-3 * n)), t.y += (t.homeY + Math.sin(t.age * 1.7) * 7 - t.y) * (1 - Math.exp(-4 * n));
						}
						if (e.phase === "dead") return N(t);
						if (!t.attack) {
							if (t.tell = 0, (t.rest -= n) > 0) return;
							let r = k[t.kind][t.phase];
							t.attack = r[t.plan++ % r.length], t.n = 0, t.turn = e.rand() * 6.28, t.t = t.attack === "charge" ? -.9 : -.45;
						}
						t.t += n, t.tell = t.t < 0 ? 1 : Math.max(0, t.tell - n * 4), t.t >= 0 && ee[t.attack](e, t, n) && (t.attack = null, t.rest = 1 - t.phase * .2);
					}
				}(m, r, t), r.dying !== 0) return r.dying > 0 ? void 0 : (r.on = !1, n = 0, m.emit({
					type: "bossGone",
					kind: r.kind,
					x: r.x,
					y: r.y
				}));
				m.phase === "play" && (u -= t) <= 0 && (u = 13, ca(m.pickups, ua(m.ship, e), m.w * (.2 + e() * .6), -30));
			}(i), function(e, t, n, r, i, a, o) {
				for (let s of e) {
					if (!s.on) continue;
					s.age += a, s.y += 92 * a, s.x += Math.sin(s.age * 2.4) * 22 * a;
					let e = t.x - s.x, c = t.y - s.y, l = Math.hypot(e, c);
					n && l < 105 && l > 1 && (s.x += e / l * 260 * a, s.y += c / l * 260 * a), s.x = Math.max(24, Math.min(r - 24, s.x)), n && l < 44 ? (s.on = !1, o(s)) : s.y > i + 40 && (s.on = !1);
				}
			}(m.pickups, o, l && m.phase === "play", m.w, m.h, i, x), function() {
				let e = m.ship, t = m.boss, n = t.on && !t.dying;
				for (let e of m.shots.items) if (e.on) {
					if (e.y < -6) e.on = !1;
					else if (n && di(t, e.x, e.y, e.r)) e.on = !1, E(e.x, e.y);
					else for (let t of m.enemies) if (t.on && di(t, e.x, e.y, e.r)) {
						e.on = !1, F(t, 1, e.x, e.y);
						break;
					}
				}
				if (m.phase !== "play") return;
				let r = e.timers.green > 0;
				for (let t of m.foeShots.items) t.on && (r && (t.x - m.guard.x) ** 2 + (t.y - m.guard.y) ** 2 < (21 + t.r) ** 2 ? (t.on = !1, m.emit({
					type: "blocked",
					x: t.x,
					y: t.y
				})) : Math.abs(t.y - e.y) < 40 && (t.x - e.x) ** 2 + (t.y - e.y) ** 2 < (14 + t.r) ** 2 && e.safe <= 0 && (t.on = !1, I(t.x, t.y)));
				for (let t of m.enemies) {
					if (!t.on || e.safe > 0 || !di(t, e.x, e.y, 14)) continue;
					let { x: n, y: r } = t;
					F(t, 5, n, r), I((n + e.x) / 2, (r + e.y) / 2);
				}
				if (n) {
					di(t, e.x, e.y, 14) && I(e.x, e.y - 20);
					for (let n of t.beams) n.on && n.t > 1 && e.y > t.y && Math.abs(t.x + n.dx - e.x) < n.hw + 14 * .7 && I(e.x, e.y - 20);
				}
			}();
		}
	};
	function h(e) {
		let t = Math.floor(m.score / i);
		m.score += e, Math.floor(m.score / 1e3) > t && m.emit({ type: "milestone" }), !f && m.score > d && (f = !0, m.emit({ type: "record" }));
	}
	function x(e) {
		let t = m.ship;
		e.kind === "shield" ? cn(t) : e.kind === "health" ? t.hp = Math.min(5, t.hp + 1) : e.kind === "score" ? h(50 * m.multiplier) : sn(t, e.kind), m.emit({
			type: "pickup",
			kind: e.kind,
			x: e.x,
			y: e.y
		});
	}
	function C(e, t) {
		let n = m.boss.on && !m.boss.dying && !m.boss.arriving ? m.boss : null, r = n ? (n.x - e) ** 2 + (n.y - t) ** 2 : 1e400;
		for (let i of m.enemies) {
			if (!i.on || i.y < 0 || i.y > m.h) continue;
			let a = (i.x - e) ** 2 + (i.y - t) ** 2;
			a < r && (r = a, n = i);
		}
		return n;
	}
	function E(t, n) {
		let i = m.boss;
		if (i.arriving || i.dying) return;
		if (i.hp--, i.flash = .07, m.emit({
			type: "hitEnemy",
			x: t,
			y: n
		}), i.hp <= 0) {
			P(i), i.dying = A, m.bosses++, m.kills++, m.levelKills++;
			for (let e of m.enemies) e.on && D(e, !1);
			return b(m.foeShots), h(r[i.kind].points * m.multiplier), m.emit({
				type: "bossDown",
				kind: i.kind,
				x: i.x,
				y: i.y
			});
		}
		let a = Math.min(i.phases - 1, Math.floor((1 - i.hp / i.max) * i.phases));
		a > i.phase && (i.phase = a, i.plan = 0, P(i), b(m.foeShots), ca(m.pickups, ua(m.ship, e), i.x, i.y + i.hh), m.emit({
			type: "bossPhase",
			kind: i.kind,
			x: i.x,
			y: i.y
		}));
	}
	function D(t, n = !0) {
		t.on = !1, m.kills++, m.levelKills++;
		let r = 0;
		if (n) {
			let n = m.multiplier;
			r = oo[t.kind].points * n, m.combo++, m.comboLeft = 5, h(r), m.multiplier > n && m.emit({ type: "combo" }), la(++l, e) && !m.boss.on && (l = 0, ca(m.pickups, ua(m.ship, e), t.x, t.y));
		}
		m.emit({
			type: "kill",
			kind: t.kind,
			x: t.x,
			y: t.y,
			points: r
		});
		let i = t.kind === "rockL" ? "rockM" : t.kind === "rockM" ? "rockS" : null;
		if (i && n) for (let n of [-1, 1]) w(m, i, t.x + n * 14, t.y, n * (50 + e() * 40));
	}
	function F(e, t, n, r) {
		e.hp -= t, e.flash = .07, e.hp <= 0 ? D(e) : m.emit({
			type: "hitEnemy",
			x: n,
			y: r
		});
	}
	function I(e, t) {
		let n = m.ship;
		if (!(n.safe > 0 || m.phase !== "play" || m.boss.on && m.boss.dying > 0)) {
			if (n.shield > 0) return n.shield--, n.safe = .7, m.emit({
				type: "shieldHit",
				x: e,
				y: t
			});
			if (n.hp--, n.safe = 1.6, m.combo = 0, n.hp > 0) return m.emit({
				type: "hurt",
				x: e,
				y: t
			});
			m.phase = "dead", m.since = 0;
			for (let e of si) n.timers[e] = 0;
			m.emit({ type: "dead" });
		}
	}
	return m;
}
// src/weblab-space/index.ts
var eo = 1 / 60, to = .5, no = 1.9, ro = 2, io = 600, ao = {
	ready: "ready",
	playing: "playing",
	paused: "paused",
	cleared: "paused",
	victory: "over",
	over: "over"
}, n = (e, t = {}) => {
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
	})("weblab-space"), r = (
	// src/arcade/audio.ts
	function() {
		let e = null, t = null, n = {
			effects: null,
			music: null
		}, r = {
			effects: !0,
			music: !0
		}, i = (t, r, i, a) => {
			let o = e.createGain();
			return o.gain.setValueAtTime(1e-4, t), o.gain.exponentialRampToValueAtTime(i, t + .008), o.gain.exponentialRampToValueAtTime(1e-4, t + r), o.connect(n[a]), o;
		}, a = (t) => e !== null && r[t] && e.state === "running";
		return {
			ready: a,
			get now() {
				return e?.currentTime ?? 0;
			},
			set(t, i) {
				r[t] = i, e && n[t].gain.setTargetAtTime(i ? .5 : 0, e.currentTime, .02);
			},
			unlock() {
				try {
					if (!e) {
						e = new AudioContext();
						let i = e.createDynamicsCompressor();
						i.connect(e.destination);
						for (let t of ["effects", "music"]) {
							let a = e.createGain();
							a.gain.value = r[t] ? .5 : 0, a.connect(i), n[t] = a;
						}
						t = e.createBuffer(1, e.sampleRate / 2, e.sampleRate);
						let a = t.getChannelData(0);
						for (let e = 0; e < a.length; e++) a[e] = Math.random() * 2 - 1;
					}
					e.state !== "running" && e.resume().catch(() => {});
				} catch {
					e = null;
				}
			},
			suspend() {
				e?.state === "running" && e.suspend().catch(() => {});
			},
			tones(t, n = "effects") {
				if (a(n)) for (let r of t) {
					let t = e.currentTime + (r.at ?? 0), a = e.createOscillator();
					a.type = r.type ?? "sine", a.frequency.setValueAtTime(r.from, t), r.to && a.frequency.exponentialRampToValueAtTime(r.to, t + r.length), a.connect(i(t, r.length, r.volume ?? .25, n)), a.start(t), a.stop(t + r.length + .02);
				}
			},
			noise(n, r, o = .25, s = 0, c = "effects") {
				if (!a(c)) return;
				let l = e.currentTime + s, u = e.createBufferSource();
				u.buffer = t, u.loop = n > .45;
				let d = e.createBiquadFilter();
				d.type = "lowpass", d.frequency.setValueAtTime(r, l), d.frequency.exponentialRampToValueAtTime(r / 5, l + n), u.connect(d).connect(i(l, n, o, c)), u.start(l), u.stop(l + n + .02);
			},
			destroy() {
				e?.close().catch(() => {}), e = null;
			}
		};
	})(), i = function(e) {
		let t = {}, n = (n, r, i) => {
			!e.ready("effects") || e.now - (t[n] ?? -1) < r || (t[n] = e.now, i());
		};
		return {
			button: () => e.tones([{
				type: "triangle",
				from: 520,
				to: 780,
				length: .08,
				volume: .2
			}]),
			laser: () => n("laser", .05, () => {
				let t = 980 + Math.random() * 90;
				e.tones([{
					type: "square",
					from: t,
					to: t / 4,
					length: .09,
					volume: .035
				}, {
					from: t * 1.5,
					to: t / 3,
					length: .07,
					volume: .06
				}]);
			}),
			tick: () => n("tick", .05, () => e.tones([{
				type: "square",
				from: 260,
				to: 180,
				length: .04,
				volume: .04
			}])),
			kill: (t) => n("kill", .04, () => {
				let n = t === "popup" || t === "rockL";
				e.noise(n ? .45 : .24, n ? 900 : 1700, n ? .4 : .24), e.tones([{
					type: "triangle",
					from: n ? 190 : 320,
					to: n ? 40 : 90,
					length: n ? .35 : .18,
					volume: .22
				}]);
			}),
			foeShot: () => n("foe", .12, () => e.tones([{
				type: "sawtooth",
				from: 300,
				to: 130,
				length: .13,
				volume: .05
			}])),
			pickup: () => e.tones(Q([
				523,
				659,
				784,
				1047
			], .05, .17, .18)),
			shieldOn: () => {
				e.tones([{
					from: 220,
					to: 880,
					length: .35,
					volume: .2
				}, {
					from: 330,
					to: 1320,
					at: .06,
					length: .4,
					volume: .12
				}]);
			},
			shieldHit: () => {
				e.noise(.2, 3200, .2), e.tones([{
					from: 900,
					to: 300,
					length: .28,
					volume: .2
				}]);
			},
			expired: () => e.tones([{
				type: "triangle",
				from: 520,
				to: 260,
				length: .16,
				volume: .1
			}]),
			hurt: () => {
				e.noise(.32, 1500, .42), e.tones([{
					type: "sawtooth",
					from: 330,
					to: 60,
					length: .35,
					volume: .17
				}]);
			},
			warning: () => e.tones([
				0,
				.42,
				.84
			].flatMap((e) => [{
				type: "square",
				from: 330,
				to: 480,
				at: e,
				length: .3,
				volume: .08
			}, {
				from: 165,
				to: 240,
				at: e,
				length: .32,
				volume: .2
			}])),
			beams: () => e.tones([{
				type: "sawtooth",
				from: 90,
				to: 640,
				length: 1,
				volume: .07
			}, {
				type: "sawtooth",
				from: 130,
				to: 70,
				at: 1,
				length: 1.6,
				volume: .09
			}]),
			charge: () => e.tones([{
				type: "sawtooth",
				from: 520,
				to: 90,
				length: .5,
				volume: .12
			}]),
			slam: () => {
				e.noise(.4, 700, .5), e.tones([{
					from: 130,
					to: 38,
					length: .4,
					volume: .35
				}]);
			},
			phase: () => {
				e.noise(.5, 1300, .4), e.tones([{
					type: "sawtooth",
					from: 110,
					to: 440,
					at: .15,
					length: .5,
					volume: .1
				}]);
			},
			bossDown: () => {
				for (let t = 0; t < 7; t++) e.noise(.3, 900 + t * 90, .32, t * .33);
				e.tones([{
					type: "sawtooth",
					from: 420,
					to: 50,
					length: 2.2,
					volume: .1
				}]);
			},
			bossGone: () => {
				e.noise(.95, 1600, .6), e.tones([{
					from: 160,
					to: 30,
					length: .9,
					volume: .4
				}, ...Q([
					523,
					659,
					784,
					1047,
					1319
				], .08, .3, .16)]);
			},
			combo: () => e.tones(Q([784, 1175], .06, .14, .13)),
			milestone: () => e.tones(Q([
				659,
				880,
				1319
			], .07, .22, .15)),
			record: () => e.tones(Q([
				523,
				659,
				784,
				1047,
				784,
				1047,
				1319
			], .1, .3, .2)),
			clear: () => e.tones(Q([
				392,
				523,
				659,
				784,
				1047
			], .09, .3, .18)),
			victory: () => e.tones([...Q([
				523,
				523,
				523,
				698,
				880,
				784,
				698,
				880,
				1047
			], .14, .34, .2), ...Q([
				262,
				262,
				262,
				349,
				440,
				392,
				349,
				440,
				523
			], .14, .34, .12)]),
			over: () => {
				e.noise(.8, 1100, .5), e.tones([
					392,
					330,
					277,
					196
				].map((e, t) => ({
					type: "triangle",
					from: e,
					to: e * .94,
					at: .35 + t * .2,
					length: .34,
					volume: .18
				})));
			}
		};
	}(r), a = function(e) {
		let t = "calm", n = 0, r = 0;
		function i(r, i) {
			let a = Math.floor(n / 16), o = n % 16, s = d[t][a % 4], c = t === "calm";
			if (o % 2 == 0) {
				let t = p[o / 2 % 8];
				e.tones([{
					type: "triangle",
					from: u(s[t % 3] + 12 + (t === 3 ? 12 : 0)),
					at: r,
					length: i * 2.6,
					volume: c ? .05 : .055
				}], "music");
			}
			if (o === 0) for (let t of s) e.tones([{
				from: u(t),
				at: r,
				length: i * 15,
				volume: .045
			}], "music");
			if (c ? o === 0 : o % 4 == 0 || o % 16 == 14 || t === "boss" && o % 2 == 0) {
				let t = u(s[0] - 24 + (o === 14 ? 12 : 0));
				e.tones([{
					type: "square",
					from: t,
					at: r,
					length: i * (c ? 8 : 1.7),
					volume: .05
				}, {
					from: t,
					at: r,
					length: i * (c ? 10 : 2.4),
					volume: .16
				}], "music");
			}
			if (!c && (o % 8 == 0 && e.tones([{
				from: 130,
				to: 42,
				at: r,
				length: .13,
				volume: .26
			}], "music"), o % 8 == 4 && e.noise(.1, 4200, .06, r, "music"), o % 4 == 2 && e.noise(.03, 9e3, .035, r, "music"), a % 8 >= 4 && o % 8 == 0)) {
				let [t, n] = m[a % 4 * 2 + o / 8];
				t && e.tones([{
					type: "square",
					from: u(57 + t),
					at: r,
					length: i * n,
					volume: .028
				}], "music");
			}
			n++;
		}
		return {
			set(e) {
				e !== t && (t = e, n = 0);
			},
			step() {
				if (!e.ready("music")) return;
				let n = 60 / f[t] / 4;
				r < e.now && (r = e.now + .04);
				for (let t = 0; t < 4 && r < e.now + .16; t++) i(r - e.now, n), r += n;
			}
		};
	}(r), o = da(), h = matchMedia("(prefers-reduced-motion: reduce)").matches, g = document.createElement("div");
	g.style.cssText = "display:block;position:relative;width:100%;height:100%", e.append(g);
	let _ = "ready", v = t.locale ?? (/^en/i.test(document.documentElement.lang) ? "en" : "sq"), y = n.getNumber("best"), b = y, x = {
		sound: n.get("muted") !== "1",
		music: n.get("music") !== "0"
	}, S = n.get("auto") === "1", w = null, T = !1, E = !1, D = !1, O = !0, k = 0, A = 0, j = 0, M = 0, N = 0, P = function(e, t) {
		let n = e.attachShadow({ mode: "open" });
		n.innerHTML = `<style>${ai}</style>${ci}`;
		let r = (e) => n.querySelector(`[data-id="${e}"]`), i = n.querySelector(".game"), a = n.querySelector("canvas"), o = r("points"), s = r("combo"), c = r("bossBar"), l = [...r("hearts").children], u = si.map((e) => {
			let t = n.querySelector(`[data-chip="${e}"]`);
			return {
				k: e,
				n: t,
				bar: t.querySelector("i"),
				on: !1
			};
		}), d, f = {
			sound: !1,
			music: !1,
			auto: !1
		}, p = -1, m = -1, h = 0, g = -1, _ = 0, v = (e, n) => r(e).addEventListener("click", () => t.onAction(n));
		for (let e of [
			"exit",
			"exit2",
			"exit3",
			"exit4"
		]) r(e).hidden = !t.canExit, v(e, "exit");
		for (let e of ui) v(e, e);
		v("wonRestart", "restart");
		for (let e of ["sound", "music"]) v(e, e), v(e + "2", e);
		r("lang").addEventListener("click", (e) => {
			let n = e.target.dataset.lang;
			n && t.onLocale(n);
		});
		let y = (e) => i.classList.toggle("touch", e);
		y(matchMedia("(hover: none), (pointer: coarse)").matches), i.addEventListener("pointerdown", (e) => y(e.pointerType === "touch"), !0);
		function b() {
			for (let [e, t, n, i] of [[
				"sound",
				[$.sound, $.mute],
				d.soundOn,
				d.soundOff
			], [
				"music",
				[$.music, $.musicOff],
				d.musicOn,
				d.musicOff
			]]) {
				let a = r(e);
				a.innerHTML = f[e] ? t[0] : t[1], a.title = f[e] ? i : n, a.setAttribute("aria-label", a.title);
			}
			for (let [e, t] of [
				["sound2", f.sound],
				["music2", f.music],
				["auto", f.auto]
			]) r(e).setAttribute("aria-checked", String(t)), r(e).querySelector("i").textContent = t ? d.on : d.off;
		}
		let x = (e, t) => {
			e.classList.remove(t), e.offsetWidth, e.classList.add(t);
		};
		function S(e, t) {
			cancelAnimationFrame(_);
			let n = performance.now(), i = (a) => {
				let o = Math.min(1, Math.max(0, (a - n) / 700));
				r(e).textContent = String(Math.round(t * (1 - (1 - o) ** 3))), o < 1 && (_ = requestAnimationFrame(i));
			};
			_ = requestAnimationFrame(i);
		}
		let C = {
			game: i,
			canvas: a,
			fire: r("fire"),
			get touch() {
				return i.classList.contains("touch");
			},
			get covered() {
				return i.clientHeight < 460 ? 62 : 96;
			},
			setTexts(e, t) {
				d = e, i.lang = t, i.setAttribute("aria-label", d.gameLabel), n.querySelectorAll("[data-text]").forEach((e) => e.textContent = d[e.dataset.text]), n.querySelectorAll("[data-label]").forEach((e) => {
					e.setAttribute("aria-label", d[e.dataset.label]), e.tagName === "BUTTON" && (e.title = d[e.dataset.label]);
				}), n.querySelectorAll("[data-lang]").forEach((e) => e.setAttribute("aria-pressed", String(e.dataset.lang === t))), b();
			},
			setSwitch(e, t) {
				f[e] = t, b();
			},
			show(e) {
				for (let t of li) r(t).classList.toggle("on", t === e);
				let n = e === null;
				i.classList.toggle("playing", n), r("pause").hidden = r("fire").hidden = !n, r("hud").hidden = e === "start" || e === "over" || e === "victory", r("bar").hidden = e !== "start", r("lang").hidden = !t.languageSwitch, (n || e === "paused") && cancelAnimationFrame(_);
			},
			setBest(e) {
				r("hi").textContent = r("startBestValue").textContent = String(e), r("startBest").hidden = r("hiLine").hidden = e === 0;
			},
			setLevel: (e) => {
				r("level").textContent = d.level(e);
			},
			hud(e, t, n, i, a) {
				e !== p && (o.textContent = String(p = e)), t !== m && (l.forEach((e, n) => e.classList.toggle("lost", n >= t)), r("hearts").classList.toggle("low", t <= 2), r("hearts").setAttribute("aria-label", `${d.health}: ${t}/5`), m >= 0 && x(r("hearts"), "bump"), m = t), n !== h && (s.hidden = n < 2, s.textContent = `x${n}`, n > h && x(s, "pop"), h = n);
				for (let e of u) {
					let t = i[e.k];
					t > 0 !== e.on && (e.n.hidden = !(e.on = t > 0)), e.on && (e.bar.style.transform = `scaleX(${(t / oi[e.k]).toFixed(2)})`);
				}
				a !== g && ((a < 0 != g < 0 || g === -1) && (r("boss").hidden = a < 0), c.style.transform = `scaleX(${Math.max(0, a).toFixed(3)})`, g = a);
			},
			setBossName: (e) => {
				r("bossName").textContent = e;
			},
			goldScore: (e) => {
				o.classList.toggle("gold", e);
			},
			toast(e, t = "", n = "normal") {
				let i = r("toast");
				i.children[0].textContent = e, i.children[1].textContent = t, i.dataset.tone = n, x(i, "show");
			},
			clearToast: () => r("toast").classList.remove("show"),
			count(e) {
				r("count").hidden = e === 0, e && r("count").replaceChildren(Object.assign(document.createElement("span"), { textContent: String(e) }));
			},
			cleared(e, t, n, i) {
				r("clearedTitle").textContent = d.cleared(e), r("clearedKills").textContent = String(n), r("clearedBonus").textContent = `+${i}`, r("live").textContent = `${d.cleared(e)} ${t} ${d.earned}`, C.show("cleared"), S("earned", t);
			},
			victory(e, t, n) {
				r("wonBadge").hidden = !n, r("wonKills").textContent = String(t), r("live").textContent = `${d.victory} ${d.score}: ${e}`, C.show("victory"), S("wonScore", e);
			},
			gameOver(e, t, n, i, a) {
				r("over").classList.toggle("isRecord", n), r("badge").hidden = !n, r("finalBest").textContent = String(t), r("overLevel").textContent = String(i), r("overKills").textContent = String(a), r("share").textContent = d.share, r("live").textContent = `${d.over}. ${d.score}: ${e}. ${n ? d.record : `${d.best}: ${t}`}`, C.show("over"), S("final", e);
			},
			shared: () => {
				r("share").textContent = d.copied;
			},
			focus: (e) => (e ? r(e) : i).focus({ preventScroll: !0 }),
			destroy() {
				cancelAnimationFrame(_), n.replaceChildren();
			}
		};
		return C;
	}(g, {
		canExit: !!(t.onExit || t.gamesUrl),
		languageSwitch: t.languageSwitch ?? !1,
		onLocale(e) {
			v = e, ee();
		},
		onAction(e) {
			if (e === "sound" || e === "music") return L(e, !E || !x[e]);
			if (!F(e)) switch (ie(), i.button(), e) {
				case "exit": return G();
				case "pause": return B();
				case "resume":
				case "next":
				case "endless": return U();
				case "share":
					K();
					return;
				case "auto": return S = !S, n.set("auto", S ? "1" : "0"), q.setAuto(S), P.setSwitch("auto", S);
				default: ae();
			}
		}
	}), F = (e) => [
		"again",
		"next",
		"endless",
		"restart"
	].includes(e) && _ !== "paused" && performance.now() - j < io;
	function ee() {
		let e = s[v];
		P.setTexts(e, v), P.setLevel(o.level), P.setBossName(e.bosses[o.boss.kind]), w?.setLabels(e.powers);
	}
	function te() {
		P.setSwitch("sound", E && x.sound), P.setSwitch("music", E && x.music);
	}
	function ie() {
		E || (E = !0, te()), r.unlock();
	}
	function L(e, t) {
		x[e] = t, n.set(e === "sound" ? "muted" : "music", e === "sound" ? t ? "0" : "1" : t ? "1" : "0"), r.set(e === "sound" ? "effects" : "music", t), E = !0, r.unlock(), te(), i.button();
	}
	function R(e) {
		e === "playing" && (M = performance.now());
		let n = ao[_];
		_ = e, ao[e] !== n && t.onStateChange?.(ao[e]);
	}
	function z() {
		q.release(), P.count(0), P.show(null), P.focus(null), R("playing"), st();
	}
	function ae() {
		if (T) return;
		if (!w) {
			D = !0;
			return;
		}
		let e = _ !== "ready";
		W(), b = y, o.events.length = 0, k = A = N = 0, P.clearToast(), P.goldScore(!1), w.reset(e), o.start(y), z();
	}
	function B() {
		if (_ !== "playing" || o.phase === "dead" || o.phase === "clear") return;
		let e = document.activeElement === g;
		k = 0, P.count(0), q.release(), W(), R("paused"), P.show("paused"), e && P.focus("resume"), st(), r.suspend();
	}
	function U() {
		_ === "paused" ? (r.unlock(), z(), k = 3, P.count(3)) : (_ === "cleared" || _ === "victory") && (P.clearToast(), w.reset(!0), o.next(), z());
	}
	function W() {
		_ === "ready" || o.score <= y || (y = Math.max(o.score, n.getNumber("best")), n.set("best", String(y)), P.setBest(y));
	}
	function G() {
		W(), t.onExit ? t.onExit() : t.gamesUrl && location.assign(t.gamesUrl);
	}
	async function K() {
		let e = s[v].shareText(o.score), n = t.shareUrl ?? location.href.split("#")[0];
		try {
			navigator.share && matchMedia("(pointer: coarse)").matches ? await navigator.share({
				title: "WebLab Space",
				text: e,
				url: n
			}) : (await navigator.clipboard.writeText(`${e} ${n}`), P.shared());
		} catch {}
	}
	let it = 0;
	function at(e) {
		let t = s[v];
		switch (w.onEvent(e), e.type) {
			case "level": return a.set("play"), P.setLevel(e.level), P.toast(t.level(e.level), t.levels[e.level - 1] ?? t.sector);
			case "shot": return i.laser();
			case "hitEnemy": return i.tick();
			case "kill": return i.kill(e.kind);
			case "bossShot": return i.foeShot();
			case "charge": return i.charge();
			case "beams": return i.beams();
			case "slam": return i.slam();
			case "blocked": return i.tick();
			case "combo": return i.combo();
			case "pickup": return e.kind === "shield" ? i.shieldOn() : i.pickup();
			case "expired": return i.expired();
			case "shieldHit": return i.shieldHit();
			case "hurt": return N = .12, i.hurt();
			case "boss": return a.set("boss"), i.warning(), P.setBossName(t.bosses[e.kind]), P.toast(t.warning, t.bosses[e.kind], "alarm");
			case "bossPhase": return i.phase();
			case "bossDown": return N = .9, i.bossDown();
			case "bossGone": return i.bossGone();
			case "milestone": return i.milestone(), P.toast(`${Math.floor(o.score / 1e3) * 1e3}!`, "", "gold");
			case "record": return i.record(), P.goldScore(!0), P.toast(t.recordLive, "", "gold");
			case "clear": return it = e.bonus, A = ro, i.clear();
			case "dead": return N = .6, A = no, P.clearToast(), i.over();
		}
	}
	let ot = (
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
		if (!w || w.lost) return;
		if (a.step(), _ === "playing" && k > 0) {
			let t = Math.ceil(k);
			k = Math.max(0, k - e / to);
			let n = Math.ceil(k);
			return n !== t && P.count(n), w.draw();
		}
		let n = N > 0 ? e * .35 : e;
		if (N = Math.max(0, N - e), _ === "playing" || _ === "over") {
			let e = Math.max(1, Math.ceil(n / eo - .2));
			for (let t = 0; t < e; t++) o.step(n / e);
			for (let e of o.events) at(e);
			o.events.length = 0;
			let t = o.boss;
			P.hud(o.score, o.ship.hp, o.multiplier, o.ship.timers, t.on && !t.dying ? t.hp / t.max : -1);
		}
		w.step(n), w.draw(), _ === "playing" && A > 0 && (A -= n) <= 0 && function() {
			let { score: e, level: n, kills: r } = o, s = e > b, c = o.phase === "dead";
			if (W(), q.release(), P.clearToast(), j = performance.now(), !c && n !== 5) return R("cleared"), P.cleared(n, e - o.levelStart, o.levelKills, it), P.focus("next");
			c ? (R("over"), P.gameOver(e, y, s, n, r), P.focus("again"), a.set("calm"), s && (w.celebrate(), i.record())) : (R("victory"), w.party(), P.victory(e, r, s), P.focus("endless"), a.set("calm"), i.victory()), t.onGameOver?.({
				score: e,
				best: y,
				isRecord: s
			});
		}();
	});
	function st() {
		ot.set(!T && w !== null && O && !document.hidden && _ !== "paused");
	}
	let q = function(e, t, n) {
		let r = new AbortController(), { signal: i } = r, a = n.controls, o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), u = -1, d = 0, f = 0, p = !1, m = (e) => {
			let t = e.composedPath()[0];
			return t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
		};
		function h() {
			let e = (e) => {
				for (let t of o) if (c[t] === e) return 1;
				return 0;
			};
			a.dx = e("right") - e("left"), a.dy = e("down") - e("up"), a.fire = e("fire") > 0 || s.size > 0 || p && u !== -1, (a.dx || a.dy) && (a.follow = !1), t.classList.toggle("held", s.size > 0);
		}
		function g(e, t) {
			a.follow = !0, a.tx = e, a.ty = t;
		}
		window.addEventListener("keydown", (e) => {
			if (!(e.ctrlKey || e.metaKey || e.altKey || m(e) || !n.capturing())) {
				if (c[e.code]) {
					if (e.preventDefault(), e.repeat) return;
					o.add(e.code), h();
				} else (e.code === "KeyP" || e.code === "Escape") && !e.repeat ? (e.preventDefault(), n.pause()) : e.code === "KeyM" && !e.repeat && n.mute();
			}
		}, { signal: i }), window.addEventListener("keyup", (e) => {
			o.delete(e.code) && (h(), n.capturing() && !m(e) && e.preventDefault());
		}, { signal: i }), e.addEventListener("pointerdown", (t) => {
			if (n.capturing()) {
				if (t.pointerType === "mouse") {
					if (t.button !== 0) return;
					let e = n.locate(t.clientX, t.clientY);
					g(e.x, e.y), s.add(t.pointerId);
				} else if (u === -1) {
					u = t.pointerId, d = t.clientX, f = t.clientY;
					let e = n.ship();
					g(e.x, e.y);
				} else s.add(t.pointerId);
				try {
					e.setPointerCapture(t.pointerId);
				} catch {}
				h();
			}
		}, { signal: i }), e.addEventListener("pointermove", (e) => {
			if (n.capturing()) {
				if (e.pointerType === "mouse") {
					if (!e.movementX && !e.movementY && !e.buttons) return;
					let t = n.locate(e.clientX, e.clientY);
					g(t.x, t.y);
				} else if (e.pointerId === u) {
					let t = n.unit() * l;
					if (!a.follow) {
						let e = n.ship();
						g(e.x, e.y);
					}
					a.tx += (e.clientX - d) * t, a.ty += (e.clientY - f) * t, d = e.clientX, f = e.clientY;
				}
			}
		}, { signal: i });
		let _ = (e) => {
			e.pointerId === u && (u = -1, a.follow = !1), s.delete(e.pointerId), h();
		};
		for (let r of [e, t]) r.addEventListener("pointerup", _, { signal: i }), r.addEventListener("pointercancel", _, { signal: i }), r.addEventListener("lostpointercapture", _, { signal: i }), r.addEventListener("contextmenu", (e) => {
			n.capturing() && e.preventDefault();
		}, { signal: i }), r.addEventListener("touchmove", (e) => {
			n.capturing() && e.cancelable && e.preventDefault();
		}, {
			signal: i,
			passive: !1
		});
		return t.addEventListener("pointerdown", (e) => {
			if (n.capturing()) {
				e.preventDefault(), s.add(e.pointerId);
				try {
					t.setPointerCapture(e.pointerId);
				} catch {}
				h();
			}
		}, { signal: i }), {
			release: function() {
				o.clear(), s.clear(), u = -1, a.follow = !1, h();
			},
			setAuto(e) {
				p = e, h();
			},
			destroy: () => r.abort()
		};
	}(P.canvas, P.fire, {
		capturing: () => _ === "playing",
		controls: o.controls,
		ship: () => o.ship,
		locate(e, t) {
			let n = P.canvas.getBoundingClientRect(), r = w.view;
			return {
				x: (e - n.left) / n.width * r.w - r.left,
				y: (t - n.top) / n.height * r.h
			};
		},
		unit: () => 1 / w.view.scale,
		pause: B,
		mute() {
			let e = !(x.sound || x.music);
			L("music", e), L("sound", e);
		}
	});
	q.setAuto(S);
	let ct = new AbortController(), { signal: J } = ct;
	P.game.addEventListener("keydown", (e) => {
		if (_ === "playing") return;
		let t = e.target.tagName === "BUTTON", n = e.code === "Space" || e.code === "Enter";
		if (e.repeat && n) return e.preventDefault();
		_ === "paused" && (e.code === "KeyP" || e.code === "Escape") ? (e.preventDefault(), e.stopPropagation(), ie(), U()) : !t && n && _ === "ready" && (e.preventDefault(), e.stopPropagation(), ie(), ae());
	}, { signal: J });
	for (let e of ["pointerdown", "keydown"]) g.addEventListener(e, () => {
		_ === "playing" && !E && ie();
	}, { signal: J });
	document.addEventListener("visibilitychange", () => {
		document.hidden ? (B(), r.suspend()) : E && _ !== "paused" && r.unlock(), st();
	}, { signal: J }), window.addEventListener("blur", () => {
		q.release(), B();
	}, { signal: J }), window.addEventListener("pagehide", W, { signal: J });
	let an = 0, on = 0, sn = !1, cn = () => {
		let { clientWidth: e, clientHeight: t } = g;
		w && e && t && (e !== an || t !== on || P.touch !== sn) && (_ === "playing" && (e !== an || t !== on) && B(), an = e, on = t, sn = P.touch, w.resize(e, t, P.covered, P.touch), w.draw());
	}, ln = new ResizeObserver(cn);
	ln.observe(g), P.game.addEventListener("pointerdown", () => {
		P.touch !== sn && cn();
	}, { signal: J });
	let un = new IntersectionObserver((e) => {
		let t = e[e.length - 1];
		O = t.isIntersecting, t.intersectionRatio < .35 && (t.time > M ? B() : (un.unobserve(g), un.observe(g))), O ? E && _ !== "paused" && r.unlock() : r.suspend(), st();
	}, { threshold: [0, .35] });
	un.observe(g), ee(), te(), P.setSwitch("auto", S), P.setBest(y), P.show("start"), t.autoFocus && P.focus(null), ri().then((e) => {
		T || (w = function(e, t, n, r) {
			let i = e.getContext("2d", { alpha: !1 }), a = t, o = !1, s = function(e) {
				let t = Array.from({ length: 150 }, (e, t) => {
					let n = t < 80 ? 0 : t < 125 ? 1 : 2;
					return {
						x: Math.random(),
						y: Math.random(),
						size: [
							1.1,
							1.7,
							2.6
						][n] * (.8 + Math.random() * .5),
						depth: [
							.16,
							.38,
							.85
						][n],
						phase: Math.random() * 6.28
					};
				}), n = {
					x: .82,
					y: .3,
					size: 1,
					speed: 9
				}, r = {
					x: .2,
					y: .16,
					size: 1,
					speed: 4
				}, i = Array.from({ length: 9 }, (e, t) => ({
					x: t * .618 % 1,
					y: Math.random(),
					r: 5 + t % 4 * 4,
					spin: t
				})), a = /* @__PURE__ */ new Map(), o = (e) => {
					let t = a.get(e);
					return t || a.set(e, t = {
						theme: e,
						clouds: function(e) {
							let t = et(V, 264), n = t.getContext("2d");
							n.fillStyle = e.bottom, n.fillRect(0, 0, V, 264), n.translate(0, nt);
							let r = e.top.charCodeAt(2) * 31 + e.bottom.charCodeAt(3) * 17, i = () => ((r = (r * 16807 + 11) % 0x7fffffff) & 65535) / 65536;
							for (let t = 0; t < 20; t++) {
								let r = i() * V, a = i() * V, o = 26 + i() * 62, s = e.clouds[t % 3];
								n.globalAlpha = .1 + i() * .13;
								for (let e of [
									-256,
									0,
									V
								]) {
									let t = n.createRadialGradient(r, a + e, 0, r, a + e, o);
									t.addColorStop(0, s), t.addColorStop(1, s + "00"), n.fillStyle = t, n.fillRect(0, -4, V, 264);
								}
							}
							return t;
						}(e),
						planet: function(e) {
							let t = et(H, H), n = t.getContext("2d"), r = H / 2, i = H * .29, a = (t) => {
								e.ring && (n.save(), n.translate(r, r), n.rotate(-.35), n.beginPath(), n.ellipse(0, 0, i * 1.62, i * .42, 0, t ? 0 : Math.PI, t ? Math.PI : 2 * Math.PI), n.strokeStyle = e.planet[2], n.globalAlpha = .6, n.lineWidth = 15, n.stroke(), n.restore());
							};
							a(!1), n.save(), n.beginPath(), n.arc(r, r, i, 0, 7), n.clip();
							let o = n.createRadialGradient(r - i * .45, r - i * .5, i * .1, r, r, i * 1.25);
							o.addColorStop(0, e.planet[0]), o.addColorStop(1, e.planet[1]), n.fillStyle = o, n.fillRect(0, 0, H, H), n.globalAlpha = .22, n.fillStyle = e.planet[2];
							for (let [e, t] of [
								[-.6, .12],
								[-.2, .2],
								[.25, .1],
								[.55, .18]
							]) n.beginPath(), n.ellipse(r, r + e * i, i * 1.1, t * i, -.25, 0, 7), n.fill();
							return n.globalAlpha = .5, n.fillStyle = "#040a1c", n.beginPath(), n.rect(0, 0, H, H), n.moveTo(309.876, r - i * .3), n.arc(r - i * .3, r - i * .3, i * 1.12, 0, Math.PI * 2), n.fill("evenodd"), n.restore(), a(!0), t;
						}(e),
						galaxy: function(e) {
							let t = et(260, 260), n = t.getContext("2d");
							n.translate(130, 130), n.rotate(-.5), n.scale(1, .45);
							let r = n.createRadialGradient(0, 0, 0, 0, 0, 110);
							r.addColorStop(0, "#ffffffcc"), r.addColorStop(.14, e + "aa"), r.addColorStop(1, e + "00"), n.fillStyle = r, n.fillRect(-130, -290, 260, 580), n.fillStyle = "#fff";
							for (let e = 0; e < 260; e++) {
								let t = e / 260, r = t * 8 + e % 2 * Math.PI;
								n.globalAlpha = (1 - t) * .6, n.fillRect(Math.cos(r) * t * 116 + Math.sin(e * 7.3) * 7, Math.sin(r) * t * 116 + Math.cos(e * 5.1) * 7, 1.8, 3);
							}
							return t;
						}(e.clouds[2]),
						sky: null,
						skyH: 0
					}), t;
				}, s = o(tt[0]), c = null, l = 1, u = 0, d = 0, f = 6, p = 0, m = 0;
				function h(e, t, a, o, s) {
					t.sky && t.skyH === o || (t.sky = e.createLinearGradient(0, 0, 0, o), t.sky.addColorStop(0, t.theme.top), t.sky.addColorStop(.75, t.theme.top + "00"), t.skyH = o);
					let c = e.globalAlpha, l = Math.max(o * 1.3, a * .9), f = d % l;
					for (let n of [f - l, f]) n < o + 20 && e.drawImage(t.clouds, 0, nt, V, V, -50 + s * .2, n, a + 100, l + 1);
					e.fillStyle = t.sky, e.fillRect(-20, -20, a + 40, o + 40), e.globalAlpha = c * .55, e.drawImage(t.galaxy, a * r.x - 90 + s * .3, o * r.y - 90, 180, 180), e.globalAlpha = c * .8;
					let p = Math.min(340, a * .62) * n.size;
					if (e.drawImage(t.planet, a * n.x - p / 2 + s * .6, o * n.y - p / 2, p, p), t.theme.rocks) {
						e.globalAlpha = c * .5, e.fillStyle = t.theme.planet[1];
						for (let t of i) {
							e.save(), e.translate(t.x * a + s * .8, t.y * (o + 60) - 30), e.rotate(u * .2 + t.spin), e.beginPath();
							for (let n = 0; n < 7; n++) {
								let r = n / 7 * 6.283, i = t.r * (.8 + (n * t.spin * 5 + n) % 4 * .09);
								e.lineTo(Math.cos(r) * i, Math.sin(r) * i);
							}
							e.fill(), e.restore();
						}
					}
					e.globalAlpha = c;
				}
				return {
					rebuild() {
						a.clear(), s = o(s.theme), c = null, l = 1;
					},
					setLevel(e, t = !1) {
						let r = o(tt[(e - 1) % tt.length]);
						r !== s && (c = t ? null : s, s = r, l = +!!t, n.x = n.x > .5 ? .16 : .84, n.y = -.25, n.size = .7 + Math.random() * .6);
					},
					step(e, o, h) {
						u += e, d += 14 * e * Math.min(o, 4), l < 1 && (l += e / 1.6) >= 1 && (c && a.delete(c.theme), c = null);
						for (let n of t) n.y += n.depth * 190 * o * e / h, n.y > 1.05 && (n.y -= 1.1, n.x = Math.random());
						for (let t of [n, r]) t.y += t.speed * e * Math.min(o, 5) / h, t.y > 1.35 && (t.y = -.4, t.x = Math.random());
						if (s.theme.rocks) for (let t of i) (t.y += (14 + t.r * 1.5) * e * Math.min(o, 5) / h) > 1 && (--t.y, t.x = Math.random());
						(f -= e) < -1.1 && (f = 7 + Math.random() * 9, p = Math.random(), m = Math.random() * .4);
					},
					draw(n, r, i, a, o) {
						c && h(n, c, r, i, a), n.globalAlpha = c ? l : 1, h(n, s, r, i, a), n.globalAlpha = 1, n.fillStyle = "#dcebff";
						let d = e ? 1 : Math.max(1, (o - 1) * 9);
						for (let e of t) n.globalAlpha = (.45 + e.depth * .5) * (.72 + .28 * Math.sin(u * 2.4 + e.phase)), n.fillRect(e.x * r + a * e.depth, e.y * i, e.size, e.size * (1 + (d - 1) * e.depth));
						if (n.globalAlpha = 1, f < 0) {
							let e = -f / 1.1, t = r * p + e * 260, a = i * m + e * 150;
							n.globalAlpha = Math.sin(e * Math.PI) * .7, n.strokeStyle = "#cfe8ff", n.lineWidth = 2, n.lineCap = "round", n.beginPath(), n.moveTo(t, a), n.lineTo(t - 64, a - 37), n.stroke(), n.globalAlpha = 1;
						}
					}
				};
			}(r), c = function() {
				let e = {
					wing: 0,
					rise: 0,
					stretch: 1,
					slosh: 0,
					wave: 1,
					dazed: 0,
					fly: 0,
					seated: !0,
					face: "happy",
					time: 0
				}, t = 0, n = 0, r = 0, i = 0, a = "happy";
				return {
					pose: e,
					show(e, t) {
						a = e, r = t;
					},
					shot: () => {
						i = i > 0 ? -1 : 1;
					},
					hit() {
						t = -5, n += 7;
					},
					hop() {
						t = 4, n -= 3;
					},
					reset() {
						e.dazed = r = 0;
					},
					step(o, s, c) {
						e.time += o;
						let l = s.phase === "dead", u = s.ship;
						e.seated = !l, e.fly = rn(e.fly, c || l ? 0 : 1, 6, o), e.rise = rn(e.rise, l ? 0 : Math.max(-1, Math.min(1, -u.vy / 500)) * .6, 12, o), e.wave = rn(e.wave, c && e.time % 4.2 < 3 ? 1 : 0, 8, o), e.dazed = rn(e.dazed, +!!l, 5, o), i *= Math.exp(-9 * o), e.wing = rn(e.wing, c ? .3 : l ? .4 : -.35 + Math.max(-1, Math.min(1, u.vx / 450)) * .25 + i * .35, 20, o), t += ((1 - e.stretch) * 420 - t * 17) * o, e.stretch = Math.max(.7, Math.min(1.25, e.stretch + t * o));
						let d = l ? 0 : Math.max(-.2, Math.min(.2, u.vx / 1900));
						n += ((d + Math.sin(e.time * 4) * .02 - e.slosh) * 120 - n * 6) * o, e.slosh = Math.max(-.28, Math.min(.28, e.slosh + n * o)), r -= o, l ? e.face = "dizzy" : r > 0 ? e.face = a : c ? e.face = e.time % 4.2 > 3.3 && e.time % 4.2 < 4 ? "wow" : "happy" : s.boss.on || s.level >= 3 ? e.face = "focused" : e.face = "happy";
					}
				};
			}(), l = function() {
				let e = Array.from({ length: en }, () => ({
					kind: "puff",
					x: 0,
					y: 0,
					vx: 0,
					vy: 0,
					g: 0,
					drag: 0,
					life: 0,
					age: 1,
					size: 0,
					color: "",
					spin: 0,
					text: ""
				})), t = 0, n = /* @__PURE__ */ new Map(), r = 2;
				function i(e, t, i, a) {
					let o = e + t + i + a, s = n.get(o);
					if (s) return s;
					n.size > 90 && n.clear(), s = document.createElement("canvas");
					let c = s.getContext("2d"), l = `800 ${i * r}px ${nn}`;
					return c.font = l, s.width = Math.ceil(c.measureText(e).width + i * r * .5), s.height = Math.ceil(i * r * 1.6), c.font = l, c.textAlign = "center", c.textBaseline = "middle", c.lineJoin = "round", a && (c.lineWidth = i * r * .3, c.strokeStyle = "#0b0c16", c.strokeText(e, s.width / 2, s.height / 2)), c.fillStyle = t, c.fillText(e, s.width / 2, s.height / 2), n.set(o, s), s;
				}
				let a = (n, r, i, a, o, s, c, l, u = 0, d = 0, f = 0, p = "") => {
					let m = e[t];
					t = (t + 1) % en, m.kind = n, m.x = r, m.y = i, m.vx = a, m.vy = o, m.life = s, m.size = c, m.color = l, m.g = u, m.drag = d, m.spin = f, m.text = p, m.age = 0;
				};
				return {
					setScale(e) {
						r = e, n.clear();
					},
					clear: () => {
						for (let t of e) t.age = t.life = 0;
					},
					explode(e, t, n, r) {
						a("flash", e, t, 0, 0, .16, 30 * n, "#fff"), a("ring", e, t, 0, 0, .4, 44 * n, r[0]);
						let i = Math.round(5 + n * 4);
						for (let o = 0; o < i; o++) {
							let i = Y(0, 6.283), s = Y(30, 210) * Math.sqrt(n);
							a("puff", e, t, Math.cos(i) * s, Math.sin(i) * s, Y(.3, .6), Y(6, 13) * Math.sqrt(n), o % 3 ? r[o % r.length] : "#ffd34d", 0, 4);
						}
						for (let o = 0; o < i; o++) {
							let i = Y(0, 6.283), s = Y(150, 420) * Math.sqrt(n);
							a("spark", e, t, Math.cos(i) * s, Math.sin(i) * s, Y(.25, .5), Y(1.6, 3), o % 2 ? "#fff" : r[0], 0, 3);
						}
						for (let i = 0; i < 2 + n * 2; i++) {
							let o = Y(0, 6.283), s = Y(60, 170) * Math.sqrt(n);
							a("glyph", e, t, Math.cos(o) * s, Math.sin(o) * s, Y(.6, 1), 16, r[i % r.length], 60, 1.2, Y(-5, 5), tn[Math.floor(Y(0, tn.length))]);
						}
					},
					hit(e, t, n) {
						for (let r = 0; r < 4; r++) a("spark", e, t, Y(-160, 160), Y(-40, 200), Y(.12, .26), Y(1.4, 2.4), r % 2 ? "#fff" : n);
					},
					rubble(e, t, n, r) {
						for (let i = 0; i < n / 3; i++) {
							let o = Y(0, 6.283), s = Y(40, 190);
							a("puff", e + Y(-n, n) * .4, t + Y(-n, n) * .4, Math.cos(o) * s, Math.sin(o) * s, Y(.3, .7), Y(3, n * .26), r[i % r.length], 40, 2);
						}
					},
					smoke: (e, t, n, r = "#5a6480") => a("smoke", e, t, Y(-14, 14), Y(50, 110), Y(.5, .9), n, r),
					spark: (e, t, n, r, i) => a("spark", e, t, n, r, Y(.2, .4), Y(1.5, 2.6), i, 0, 2),
					stars(e, t, n, r, i = 1) {
						for (let o = 0; o < n; o++) {
							let s = o / n * 6.283 + Y(-.3, .3), c = Y(90, 230) * i;
							a("star", e, t, Math.cos(s) * c, Math.sin(s) * c, Y(.45, .8), Y(3, 6), r[o % r.length], 60, 1.5);
						}
					},
					rain(e, t, n, r) {
						for (let i = 0; i < n; i++) a("confetti", e + Y(0, t), -Y(0, 170), Y(-40, 40), Y(90, 200), Y(2, 3.2), Y(4, 7), r[i % r.length], 60, 0, Y(-8, 8));
					},
					ring: (e, t, n, r = "#fff") => a("ring", e, t, 0, 0, .45, n, r),
					text: (e, t, n, r = "#fff", i = 20, o = .8) => a("text", e, t, 0, -55, o, i, r, 0, 0, 0, n),
					step(t) {
						for (let n of e) if (!(n.age >= n.life)) {
							if (n.age += t, n.drag) {
								let e = Math.max(0, 1 - n.drag * t);
								n.vx *= e, n.vy *= e;
							}
							n.vy += n.g * t, n.x += n.vx * t, n.y += n.vy * t;
						}
					},
					draw(t) {
						t.lineCap = "round";
						for (let n of e) {
							if (n.age >= n.life) continue;
							let e = n.age / n.life;
							switch (t.globalAlpha = Math.min(1, (1 - e) * 2.2), n.kind) {
								case "spark":
									t.strokeStyle = n.color, t.lineWidth = n.size * (1 - e * .5), t.beginPath(), t.moveTo(n.x, n.y), t.lineTo(n.x - n.vx * .045, n.y - n.vy * .045), t.stroke();
									break;
								case "star":
									se(t, n.x, n.y, n.size * 1.4, n.color, 1.6);
									break;
								case "text":
								case "glyph": {
									let e = i(n.text, n.color, n.size, n.kind === "text"), a = (n.kind === "text" ? 1 + .35 * Math.max(0, 1 - n.age * 7) : 1) / r;
									t.save(), t.translate(n.x, n.y), n.spin && t.rotate(n.spin * n.age), t.drawImage(e, -e.width / 2 * a, -e.height / 2 * a, e.width * a, e.height * a), t.restore();
									break;
								}
								case "confetti":
									t.fillStyle = n.color, t.save(), t.translate(n.x, n.y), t.rotate(n.spin * n.age), t.scale(1, Math.cos(n.spin * n.age * 1.3)), t.fillRect(-n.size, -n.size / 2, n.size * 2, n.size), t.restore();
									break;
								case "ring":
									t.strokeStyle = n.color, t.lineWidth = 7 * (1 - e), t.beginPath(), t.arc(n.x, n.y, n.size * (.25 + .75 * Math.sqrt(e)), 0, 7), t.stroke();
									break;
								default: n.kind === "smoke" && (t.globalAlpha *= .45), n.kind === "flash" && (t.globalAlpha *= .8), t.fillStyle = n.color, t.beginPath(), t.arc(n.x, n.y, n.size * (n.kind === "puff" ? 1 - e * .8 : .6 + e * .6), 0, 7), t.fill();
							}
						}
						t.globalAlpha = 1;
					}
				};
			}(), u = {
				pose: c.pose,
				bank: 0,
				thrust: 1,
				muzzle: 0,
				shield: 0,
				ripple: 0,
				hurt: 0
			}, d = {
				green: 0,
				blue: 0
			}, f = {
				w: 480,
				h: 720,
				left: 0,
				scale: 1,
				dpr: 1,
				portrait: !0
			}, p = null, m = "title", h = 0, g = 0, _ = 0, v = 0, y = 0, b = 1, x = 0, S = 0, w = 0, T = 0, E = {}, D = {
				x: 0,
				y: 0
			}, O = (e) => l.text(Math.max(90, Math.min(n.w - 90, n.ship.x)), n.ship.y - 78, E[e], rt[e].color, 24, 1.1);
			function k(e) {
				let t = c.pose.time, r = f.portrait ? Math.min(3.4, f.h / 270, f.w / 175) : Math.min(3.8, f.h / 215, f.w / 330), o = f.w * (f.portrait ? .5 : .735) - f.left, s = f.h * (f.portrait ? .47 : .53), l = Math.sin(t * 1.8) * 3 * r, d = e * 500;
				a.setScale(re * r * f.scale * f.dpr);
				for (let [e, n] of [["green", -1], ["blue", 1]]) i.save(), i.translate(o + n * (69 * r + d), s + (28 + Math.sin(t * 2.1 + n * 1.4) * 5) * r), i.scale(r * .86, r * .86), ce(i, a, e, t * .8 + n, .6, 1, n * .09), i.restore();
				e > 0 || (i.save(), i.translate(o, s + l), i.scale(r, r), a.setScale(ne * r * f.scale * f.dpr), lr(i, a, u, n.ship), i.restore());
			}
			function A(e, t, r, o) {
				let s = d[e];
				s < .02 || (i.save(), i.translate(t, r + (1 - s) * 160), i.scale(.78, .78), i.globalAlpha = Math.min(1, s * 1.5) * (n.ship.timers[e] < 3 && n.ship.timers[e] > 0 ? .65 + .35 * Math.sin(o * 14) : 1), ce(i, a, e, o, 1, 1, 0), e === "green" && le(i, 27, o, ii.green, .12), i.restore());
			}
			let j = new AbortController();
			e.addEventListener("contextlost", () => {
				o = !0;
			}, { signal: j.signal }), e.addEventListener("contextrestored", () => void ri().then((e) => {
				j.signal.aborted || (a = e, p = ut(f.scale * f.dpr), l.setScale(f.scale * f.dpr), F = "", s.rebuild(), o = !1, M());
			}), { signal: j.signal });
			function M() {
				if (o) return;
				let { w: e, h: t, left: d, scale: S, dpr: w } = f, T = c.pose.time, E = n.ship, O = n.boss;
				if (!p) return;
				let j = S * w;
				if (i.setTransform(j, 0, 0, j, 0, 0), i.imageSmoothingQuality = "medium", g > 0 && !r) {
					let n = g * g * 8, r = 1 + 2.2 * n / Math.min(e, t);
					i.translate(e / 2 + Math.sin(T * 71) * n, t / 2 + Math.cos(T * 83) * n), i.scale(r, r), i.translate(-e / 2, -t / 2);
				}
				if (s.draw(i, e, t, x, b), i.translate(d, 0), m === "game") {
					d > 8 && function(e) {
						i.fillStyle = "rgba(4,10,28,.34)", i.fillRect(-f.left - 20, -20, f.left + 20, e + 40), i.fillRect(n.w, -20, f.left + 20, e + 40), i.fillStyle = "rgba(109,196,252,.3)";
						let t = c.pose.time * 60 % 48;
						for (let r of [-2, n.w]) for (let n = t - 48; n < e; n += 48) i.fillRect(r, n, 2, 26);
					}(t), a.setScale(re * j);
					for (let e of n.pickups) {
						if (!e.on) continue;
						i.save(), i.translate(e.x, e.y);
						let t = e.kind === "green" || e.kind === "blue", n = 1 + Math.sin(e.age * 6) * .05;
						i.scale(n, n), t ? (ce(i, a, e.kind, e.age, .6), le(i, 31, e.age, ii[e.kind])) : (i.rotate(Math.sin(e.age * 2.6) * .14), le(i, 30, e.age, rt[e.kind].color, .28), dt(i, p.powers[e.kind])), i.restore();
					}
					for (let e of n.enemies) {
						if (!e.on) continue;
						let t = C(e.kind) ? e.variant : Math.floor(e.age * (e.kind === "glitch" ? 16 : 9)) % 2;
						i.save(), i.translate(e.x, e.y), i.rotate(e.rot), e.kind === "popup" && e.hp < e.max * .5 && i.translate(Math.sin(e.age * 50) * 1.3, 0), dt(i, p.enemies[e.kind][t], e.flash > 0), i.restore();
					}
					O.on && (function(e, t, n, r) {
						for (let i of t.beams) {
							if (!i.on) continue;
							let a = t.x + i.dx, o = t.y + t.hh * .7;
							if (i.t < 1) {
								e.strokeStyle = `rgba(255,90,120,${.35 + .45 * Math.abs(Math.sin(i.t * 12))})`, e.lineWidth = 2, e.setLineDash([12, 9]), e.lineDashOffset = -r * 90, e.beginPath(), e.moveTo(a, o), e.lineTo(a, n + 20), e.stroke(), e.setLineDash([]), e.beginPath(), e.arc(a, o, 4 + i.t * 9, 0, 7), e.fillStyle = "#ff4d6d88", e.fill();
								continue;
							}
							let s = Math.min(1, (i.t - 1) * 9, (i.life - i.t) * 6);
							for (let [t, c] of [
								[i.hw * 1.9, "#ff3f7f44"],
								[i.hw, "#ff3f7f"],
								[i.hw * .5, "#fff"]
							]) {
								let i = Math.max(0, t * s * (1 + Math.sin(r * 40) * .06));
								e.fillStyle = c, e.fillRect(a - i, o, i * 2, n - o + 30);
							}
						}
					}(i, O, t, T), function(e, t) {
						let n = t.boss, r = n.age, i = n.flash > 0 && Math.floor(n.flash * 100) % 2 == 0, a = (e) => i ? "#fff" : e, o = n.phase / Math.max(1, n.phases - 1), s = Math.max(-1, Math.min(1, (t.ship.x - n.x) / 160)), c = (t, n, r = 5) => {
							e.beginPath(), t(), e.fillStyle = a(n), e.strokeStyle = I, e.lineWidth = r, e.fill(), e.stroke();
						}, l = (t, n, ...r) => {
							e.beginPath();
							for (let [t, n] of r) e.lineTo(t, n);
							e.lineWidth = t, e.strokeStyle = n, e.stroke();
						}, u = (t, r, i, a, u = I) => {
							for (let d of [-1, 1]) c(() => e.ellipse(d * r, t, i, i * 1.1, 0, 0, 7), "#fff", 4), e.beginPath(), e.arc(d * r + s * i * .42, t + i * .3, i * .5, 0, 7), e.fillStyle = n.tell > .3 || n.dying ? "#ff1f3f" : a, e.fill(), l(i * .5, u, [d * (r + i * 1.25), t - i * (1.35 + o * .2)], [d * (r - i * .95), t - i * .6]);
						}, d = (t, i, o) => {
							let s = o * (.5 + .5 * Math.max(n.tell, Math.sin(r * 5) * .4 + .4));
							c(() => {
								e.moveTo(-i, t), e.quadraticCurveTo(0, t - 7, i, t), e.quadraticCurveTo(0, t + 8 + s * 2.2, -i, t), e.closePath();
							}, "#5a0f24", 4), e.fillStyle = a("#fff");
							for (let n = -2; n <= 2; n++) e.beginPath(), e.moveTo(n * i * .32 - 5, t - 1), e.lineTo(n * i * .32 + 5, t - 1), e.lineTo(n * i * .32, t + 7), e.fill();
						};
						e.save();
						let f = n.dying > 0 ? 5 : n.tell > .5 ? 2.5 : 0;
						e.translate(n.x + Math.sin(r * 83) * f, n.y + Math.cos(r * 71) * f), e.rotate(Math.sin(r * 1.3) * .03 + (n.dying > 0 ? Math.sin(r * 9) * .09 : 0));
						let p = Math.sin(r * 3) * .015;
						e.scale(1 + p, 1 - p), e.lineJoin = e.lineCap = "round";
						let m = e.createRadialGradient(0, 0, 20, 0, 0, 140);
						if (m.addColorStop(0, ue[n.kind][0] + (o > 0 ? "99" : "55")), m.addColorStop(1, ue[n.kind][0] + "00"), e.fillStyle = m, e.fillRect(-140, -140, 280, 280), n.kind === "megabug") {
							for (let t of [-1, 1]) {
								e.save(), e.scale(t, 1), e.rotate(-.25 + Math.sin(r * 26) * .16), e.globalAlpha = .75, c(() => e.ellipse(58, -24, 44, 17, -.4, 0, 7), "#bfe6ff", 3.5), e.restore();
								for (let e = 0; e < 3; e++) {
									let n = Math.sin(r * 9 + e * 2 + t) * 5;
									l(7, I, [t * 44, -8 + e * 17], [t * 68, -14 + e * 22 + n], [t * 74, 4 + e * 23 + n]);
								}
								l(6, I, [t * 16, 34], [t * 26, 54], [t * 38, 58 + Math.sin(r * 6 + t) * 3]), c(() => e.arc(t * 38, 58 + Math.sin(r * 6 + t) * 3, 6, 0, 7), "#ffd34d", 4);
							}
							c(() => e.ellipse(0, 0, 55, 47, 0, 0, 7), "#e8325a", 6), l(5, I, [0, -46], [0, -10]), e.fillStyle = a("#9c1637");
							for (let t of [-1, 1]) for (let [n, r, i] of [
								[
									32,
									-20,
									9
								],
								[
									17,
									-32,
									6
								],
								[
									44,
									0,
									5
								]
							]) e.beginPath(), e.arc(t * n, r, i, 0, 7), e.fill();
							u(4, 19, 12, I), d(25, 20, 7);
						} else if (n.kind === "error404") {
							for (let t of [-1, 1]) l(6, I, [t * 24, -52], [t * 40, -78 + Math.sin(r * 7 + t) * 3]), c(() => e.arc(t * 40, -78 + Math.sin(r * 7 + t) * 3, 6, 0, 7), Math.sin(r * 8) > 0 ? "#ff4d6d" : "#ffd34d", 4), c(() => e.roundRect(t * 84 - 12, -22, 24, 48, 7), "#8a93b0", 5), c(() => e.roundRect(t * 84 - 8, 20, 16, 14, 3), "#ff4d6d", 4);
							c(() => e.roundRect(-80, -54, 160, 108, 12), "#7a4be0", 6), c(() => e.roundRect(-68, -42, 136, 84, 6), o > 0 ? "#3a0f2c" : "#101a3e", 4), e.save(), e.beginPath(), e.rect(-66, -40, 132, 80), e.clip();
							let t = Math.sin(r * 13) > .9 ? 6 : 0;
							e.font = "800 46px \"Inter Tight Variable\",\"Inter Tight\",system-ui,sans-serif", e.textAlign = "center";
							for (let [n, r] of [
								[-2 - t, "#ff3fa4"],
								[2 + t, "#3ff0ff"],
								[0, "#fff"]
							]) e.fillStyle = a(r), e.fillText("4", -42 + n, 32), e.fillText("4", 42 + n, 32);
							e.fillStyle = "rgba(255,255,255,.07)";
							for (let t = -40 + r * 24 % 8; t < 40; t += 8) e.fillRect(-66, t, 132, 2.5);
							e.restore(), u(-17, 24, 12, I, a("#b78cff")), c(() => e.ellipse(0, 19, 11, 11 + n.tell * 5 + Math.sin(r * 5) * 1.5, 0, 0, 7), "#ff4d6d", 4);
						} else {
							let t = (t, n) => {
								e.strokeStyle = t, e.lineWidth = n, e.stroke(de);
							};
							for (let t of [-1, 1]) {
								let i = Math.sin(r * 8 + t) * 4;
								l(11, I, [t * 25, 60], [t * 25 + i, 82]);
								let o = t * (90 + Math.sin(r * 2 + t) * 5), s = 14 + Math.sin(r * 3.2 + t * 2) * 12 - n.tell * 30;
								l(24, I, [t * 58, 12], [o, s]), l(13, a("#8a1f6a"), [t * 58, 12], [o, s]), c(() => e.arc(o, s, 14, 0, 7), "#8a1f6a", 5);
							}
							for (let t = -2; t <= 2; t++) c(() => {
								e.moveTo(t * 24 - 13, -58), e.lineTo(t * 25, -88 - (2 - Math.abs(t)) * 7 - Math.sin(r * 4 + t) * 3), e.lineTo(t * 24 + 13, -58), e.closePath();
							}, "#ffd34d", 5);
							t(a("#ffb3d9"), 12), t(I, 7), e.fillStyle = a(o > .9 ? "#b3173f" : o > 0 ? "#9c1c5a" : "#6a2a8a"), e.fill(de), l(5, "rgba(255,255,255,.28)", [-34, -46], [-46, -38], [-34, -30]), l(5, "rgba(255,255,255,.28)", [-14, -30], [-22, -46]), o > 0 && l(4, "#ffa63d", [64, -30], [44, -22], [50, -8], [34, 2]), o > .9 && l(4, "#ffa63d", [-64, 24], [-46, 30], [-50, 44], [-32, 56]), u(-8, 24, 15, I), d(24, 32, 12);
						}
						e.restore();
					}(i, n));
					for (let e of n.shots.items) e.on && N(p.shots[e.kind], e.x, e.y, e.kind === "laser" && e.vx ? Math.atan2(e.vx, -e.vy) : 0);
				}
				if (m === "game" ? h < 1 && k(.02 + ((e) => e * e * (3 - 2 * e))(h)) : k(0), m === "game") {
					a.setScale(re * j), A("green", n.guard.x, n.guard.y, T), A("blue", n.mate.x, n.mate.y, T + 1), a.setScale(ne * j), n.phase === "dead" ? function(e) {
						i.save(), i.translate(D.x, D.y + Math.sin(e * 2) * 6);
						let t = 1 + .5 * c.pose.dazed;
						i.scale(t, t), i.save(), i.rotate(Math.sin(e * 1.4) * .3), oe(i, a, c.pose), i.restore(), function(e, t, n, r) {
							if (!(n <= 0)) for (let i = 0; i < 3; i++) {
								let a = t * 4 + i * Math.PI * 2 / 3;
								se(e, Math.cos(a) * 26, r + Math.sin(a) * 7, (5 + Math.sin(a) * 1.2) * n, i === 1 ? "#6dc4fc" : "#fff", 2);
							}
						}(i, e, c.pose.dazed, -36), le(i, 48, e, "#6dc4fc", .12), i.restore();
					}(T) : E.safe > 0 && n.phase === "play" && n.entering <= 0 && u.hurt < .6 && Math.floor(T * 14) % 2 || (i.save(), i.translate(E.x, E.y), lr(i, a, u, E), i.restore());
					for (let e of n.foeShots.items) e.on && N(p.shots[e.kind], e.x, e.y, e.kind === "shard" ? Math.atan2(e.vy, e.vx) : 0);
				}
				l.draw(i), i.setTransform(j, 0, 0, j, 0, 0), y > 0 && function(e, t) {
					let r = `${e} ${t}`;
					F !== r && (P = i.createRadialGradient(e / 2, t / 2, Math.min(e, t) * .35, e / 2, t / 2, Math.hypot(e, t) / 2), P.addColorStop(0, "rgba(255,40,80,0)"), P.addColorStop(1, "rgba(255,40,80,.75)"), F = r), i.globalAlpha = Math.min(1, y) * (y > 1 || n.boss.arriving ? .65 + .35 * Math.sin(c.pose.time * 10) : 1), i.fillStyle = P, i.fillRect(0, 0, e, t), i.globalAlpha = 1;
				}(e, t);
				let M = Math.max(r ? 0 : _ * _ * .8, v);
				M > 0 && (i.fillStyle = v > _ ? `rgba(10,19,48,${M})` : `rgba(255,255,255,${M})`, i.fillRect(0, 0, e, t));
			}
			function N(e, t, n, r) {
				if (!r) return i.drawImage(e.c, t - e.w / 2, n - e.h / 2, e.w, e.h);
				i.save(), i.translate(t, n), i.rotate(r), i.drawImage(e.c, -e.w / 2, -e.h / 2, e.w, e.h), i.restore();
			}
			let P = null, F = "";
			return {
				view: f,
				get lost() {
					return o;
				},
				resize: function(t, r, i, a) {
					f.dpr = Math.min(2, window.devicePixelRatio || 1);
					let o = Math.min(r / (r < 460 ? 600 : 720), t / 420);
					f.scale = o, f.w = t / o, f.h = r / o, f.portrait = t < r * 1.05;
					let s = Math.min(720, f.w);
					f.left = (f.w - s) / 2, e.width = Math.round(t * f.dpr), e.height = Math.round(r * f.dpr), n.resize(s, f.h, i / o, a && f.portrait ? 120 : 56);
					let c = o * f.dpr;
					(!p || Math.abs(p.scale / c - 1) > .02) && (p = ut(c), l.setScale(c));
				},
				step: function(e) {
					let t = n.ship, r = n.boss, i = n.phase === "dead";
					h = m === "game" ? Math.min(1, h + e / .6) : 0, g = Math.max(0, g - e * 2.3), _ = Math.max(0, _ - e * 2.4), v = Math.max(0, v - e * 2.8), y = Math.max(0, y - e * 1.1), u.muzzle = Math.max(0, u.muzzle - e * 13), u.ripple = Math.max(0, u.ripple - e * 3), u.hurt = Math.max(0, u.hurt - e * 2.5), u.shield = Z(u.shield, +(t.shield > 0 && !i), 9, e), u.bank = Z(u.bank, m === "game" ? Math.max(-1, Math.min(1, t.vx / 420)) : Math.sin(c.pose.time * 1.2) * .25, 10, e);
					let a = n.phase === "clear" && n.since > 1 && m === "game";
					u.thrust = Z(u.thrust, a ? 2.6 : m === "game" ? 1.05 - Math.max(-.5, Math.min(.75, t.vy / 520)) : 1, 9, e), b = Z(b, a ? 9 : m === "party" ? 1.6 : 1, a ? 2.4 : 2, e), x = Z(x, m === "game" ? (n.w / 2 - t.x) * .09 : 0, 5, e), s.step(e, i ? .4 : b, f.h), c.step(e, n, m !== "game" || n.phase === "clear"), l.step(e);
					for (let n of ["green", "blue"]) d[n] = Z(d[n], +(t.timers[n] > 0 && !i), 8, e);
					if (m === "game" && !i && (S += e) > .05 && (S = 0, t.hp <= 2 && l.smoke(t.x + (Math.random() - .5) * 30, t.y + 34, 5 + Math.random() * 6, t.hp === 1 ? "#7a8199" : "#5a6480"), a)) for (let e of [-15, 15]) l.spark(t.x + e, t.y + 60, (Math.random() - .5) * 90, 340, "#6dc4fc");
					if (i && (D.x = Z(D.x, n.w / 2, .7, e), D.y = Z(D.y, f.h * .6, .9, e)), r.on && r.dying > 0 && (w -= e) < 0 && (w = .07 + r.dying * .07, g = Math.max(g, .45), l.explode(r.x + (Math.random() - .5) * r.hw * 2, r.y + (Math.random() - .5) * r.hh * 2, .9 + Math.random(), ue[r.kind])), m === "party" && (T -= e) < 0) {
						T = .35 + Math.random() * .4;
						let e = Math.random() * f.w - f.left, t = f.h * (.08 + Math.random() * .45), n = X[Math.floor(Math.random() * X.length)];
						l.ring(e, t, 60, n), l.stars(e, t, 14, [
							n,
							"#fff",
							"#ffd34d"
						], 1.4), l.rain(-f.left, f.w, 6, X);
					}
				},
				draw: M,
				onEvent: function(e) {
					let t = n.ship;
					switch (e.type) {
						case "level":
							s.setLevel(e.level), b = 3;
							break;
						case "shot":
							u.muzzle = 1, c.shot();
							break;
						case "hitEnemy":
							l.hit(e.x, e.y, "#6dc4fc");
							break;
						case "kill": {
							let t = e.kind === "popup" ? 2 : e.kind === "spam" ? 1.4 : 1;
							C(e.kind) ? l.rubble(e.x, e.y, e.kind === "rockL" ? 40 : e.kind === "rockM" ? 26 : 15, lt[e.kind]) : l.explode(e.x, e.y, t, lt[e.kind]), t > 1 && (g = Math.max(g, .25 * t)), e.points && l.text(e.x, e.y - 14, `+${e.points}`, "#fff", 15 + t * 3, .65);
							break;
						}
						case "pickup":
							c.show("happy", 1.4), c.hop(), l.ring(t.x, t.y, 74, rt[e.kind].color), l.stars(e.x, e.y, 10, [rt[e.kind].color, "#fff"]), e.kind === "shield" && (u.ripple = 1), O(e.kind);
							break;
						case "blocked":
							l.ring(e.x, e.y, 24, ii.green), l.hit(e.x, e.y, ii.green);
							break;
						case "shieldHit":
							c.show("wow", .8), u.ripple = 1, g = Math.max(g, .4), l.ring(t.x, t.y, 92, "#4fe0dc"), l.stars(e.x, e.y, 8, ["#4fe0dc", "#fff"]);
							break;
						case "hurt":
							c.show("squeeze", .9), c.hit(), u.hurt = 1, g = Math.max(g, .8), y = 1, l.explode(e.x, e.y, .8, ["#6dc4fc", "#1677f2"]);
							break;
						case "dead":
							D.x = t.x, D.y = t.y, c.hit(), g = 1.1, _ = .8, l.explode(t.x, t.y, 2.6, [
								"#1677f2",
								"#6dc4fc",
								"#fff"
							]), l.rubble(t.x, t.y, 40, [
								"#fff",
								"#1677f2",
								"#6dc4fc",
								"#c9d6ea"
							]);
							break;
						case "slam":
							g = Math.max(g, .7), l.ring(e.x, e.y, 120, "#ffd34d"), l.rubble(e.x, e.y, 34, ue[n.boss.kind]);
							break;
						case "boss":
							y = 1.4;
							break;
						case "bossPhase":
							g = .9, _ = .45, l.explode(e.x, e.y, 2.4, ue[e.kind]);
							break;
						case "bossDown":
							g = 1, _ = .7, w = 0;
							break;
						case "bossGone":
							g = 1.3, _ = 1;
							for (let t = 0; t < 3; t++) l.explode(e.x + (t - 1) * 55, e.y + t % 2 * 24, 2.8, ue[e.kind]);
							l.stars(e.x, e.y, 26, [
								"#ffd34d",
								"#fff",
								"#6dc4fc"
							], 2), l.ring(e.x, e.y, 330, "#ffd34d");
							break;
						case "clear":
							c.show("happy", 9), l.rain(0, n.w, 60, X);
							break;
						case "milestone":
							l.rain(0, n.w, 36, X);
							break;
						case "record": l.rain(0, n.w, 50, X), l.stars(t.x, t.y - 40, 14, ["#ffd34d", "#fff"]);
					}
				},
				setLabels: (e) => {
					E = e;
				},
				reset(e) {
					m = "game", c.reset(), l.clear(), g = _ = y = u.hurt = d.green = d.blue = 0, e && (v = h = 1);
				},
				party() {
					m = "party", v = .8, l.clear(), l.rain(-f.left, f.w, 90, X);
				},
				celebrate: () => l.rain(0, n.w, 80, X),
				destroy() {
					j.abort(), e.width = e.height = 0;
				}
			};
		}(P.canvas, e, o, h), w.setLabels(s[v].powers), cn(), P.game.classList.add("loaded"), st(), D && ae());
	}).catch((e) => console.error("WebLab Space could not load its pictures", e));
	let dn = {
		get state() {
			return ao[_];
		},
		start: ae,
		pause: B,
		resume: U,
		setMuted(e) {
			L("sound", !e), L("music", !e);
		},
		destroy() {
			T || (W(), T = !0, ot.set(!1), ct.abort(), ln.disconnect(), un.disconnect(), q.destroy(), r.destroy(), w?.destroy(), P.destroy(), g.remove());
		}
	};
	return r.set("effects", x.sound), r.set("music", x.music), dn;
};
export { n as createGame, n as default };
