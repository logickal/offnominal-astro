import * as THREE from "/vendor/three.module.js";

function mulberry32(seed) {
	return function () {
		let t = (seed += 0x6d2b79f5);
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

const seed = (new URLSearchParams(location.search).get("seed") | 0) || 12345;
const rand = mulberry32(seed);

const palette = ["#f2f2f2", "#171717", "#E293E4", "#4C844A"];
const background = "#0b0b0b";

function initLifeHero() {
	const root = document.querySelector("[data-life-root]");
	const canvas = root?.querySelector("[data-life-canvas]");
	if (!root || !canvas) {
		console.warn("[LifeHero] Missing root or canvas", { root, canvas });
		return;
	}

	const ctx = canvas.getContext("2d", { alpha: false });
	if (!ctx) return;

	let width = 0;
	let height = 0;
	let cols = 0;
	let rows = 0;
	let cellWidth = 12;
	let cellHeight = 12;
	let cellBase = 12;
	const fixedCols = 30;
	const fixedRows = 8;
	let currentGrid = [];
	let nextGrid = [];
	let currentColorIndex = [];
	let nextColorIndex = [];
	let currentOpacityMax = [];
	let nextOpacityMax = [];
	let currentOpacityPhase = [];
	let nextOpacityPhase = [];
	let currentOpacityRate = [];
	let nextOpacityRate = [];

	function alloc() {
		currentGrid = new Uint8Array(cols * rows);
		nextGrid = new Uint8Array(cols * rows);
		currentColorIndex = new Uint8Array(cols * rows);
		nextColorIndex = new Uint8Array(cols * rows);
		currentOpacityMax = new Float32Array(cols * rows);
		nextOpacityMax = new Float32Array(cols * rows);
		currentOpacityPhase = new Float32Array(cols * rows);
		nextOpacityPhase = new Float32Array(cols * rows);
		currentOpacityRate = new Float32Array(cols * rows);
		nextOpacityRate = new Float32Array(cols * rows);
	}

	function seedRandom(density = 0.28) {
		for (let i = 0; i < currentGrid.length; i++) {
			const alive = rand() < density ? 1 : 0;
			currentGrid[i] = alive;
			if (alive) {
				currentColorIndex[i] = (rand() * palette.length) | 0;
				currentOpacityMax[i] = 0.15 + rand() * 0.4;
				currentOpacityPhase[i] = rand() * 1000;
				currentOpacityRate[i] = 0.02 + rand() * 0.06;
			}
		}
	}

	function resize() {
		const rect = root.getBoundingClientRect();
		width = Math.max(1, Math.floor(rect.width));
		height = Math.max(1, Math.floor(rect.height));
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		canvas.width = Math.floor(width * dpr);
		canvas.height = Math.floor(height * dpr);
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

		cols = fixedCols;
		rows = fixedRows;
		cellWidth = width / cols;
		cellHeight = height / rows;
		cellBase = Math.max(6, Math.min(cellWidth, cellHeight));
		if (currentGrid.length !== cols * rows) {
			alloc();
			seedRandom();
		}
		if (three) {
			three.resize(width, height, canvas.width, canvas.height);
		}
	}

	function idx(x, y) {
		return y * cols + x;
	}

	function neighborCount(x, y) {
		let count = 0;
		for (let dy = -1; dy <= 1; dy++) {
			for (let dx = -1; dx <= 1; dx++) {
				if (!dx && !dy) continue;
				const nx = (x + dx + cols) % cols;
				const ny = (y + dy + rows) % rows;
				count += currentGrid[idx(nx, ny)];
			}
		}
		return count;
	}

	let lastUpdate = 0;
	let transitionStart = 0;
	let inTransition = false;
	let startTime = 0;

	function sprinkleInto(
		targetGrid,
		targetColor,
		targetOpacityMax,
		targetPhase,
		targetRate
	) {
		const sprinkle = Math.max(6, Math.floor(targetGrid.length * 0.004));
		for (let i = 0; i < sprinkle; i++) {
			const x = (rand() * cols) | 0;
			const y = (rand() * rows) | 0;
			const pos = idx(x, y);
			targetGrid[pos] = 1;
			targetColor[pos] = (rand() * palette.length) | 0;
			targetOpacityMax[pos] = 0.15 + rand() * 0.4;
			targetPhase[pos] = rand() * 1000;
			targetRate[pos] = 0.02 + rand() * 0.06;
		}
	}

	function computeNext() {
		let changed = 0;
		let aliveCount = 0;
		for (let y = 0; y < rows; y++) {
			for (let x = 0; x < cols; x++) {
				const i = idx(x, y);
				const alive = currentGrid[i];
				const neighbors = neighborCount(x, y);
				let nextAlive = 0;
				if (alive) {
					nextAlive = neighbors === 2 || neighbors === 3 ? 1 : 0;
				} else {
					nextAlive = neighbors === 3 ? 1 : 0;
				}
				nextGrid[i] = nextAlive;
				if (nextAlive !== alive) changed++;
				if (nextAlive) {
					aliveCount++;
					if (alive) {
						nextColorIndex[i] = currentColorIndex[i];
						nextOpacityMax[i] = currentOpacityMax[i];
						nextOpacityPhase[i] = currentOpacityPhase[i];
						nextOpacityRate[i] = currentOpacityRate[i];
					} else {
						nextColorIndex[i] = (rand() * palette.length) | 0;
						nextOpacityMax[i] = 0.15 + rand() * 0.4;
						nextOpacityPhase[i] = rand() * 1000;
						nextOpacityRate[i] = 0.02 + rand() * 0.06;
					}
				}
			}
		}

		if (aliveCount < nextGrid.length * 0.03 || changed < nextGrid.length * 0.003) {
			sprinkleInto(
				nextGrid,
				nextColorIndex,
				nextOpacityMax,
				nextOpacityPhase,
				nextOpacityRate
			);
		}
	}

	function swapStates() {
		let temp = currentGrid;
		currentGrid = nextGrid;
		nextGrid = temp;
		temp = currentColorIndex;
		currentColorIndex = nextColorIndex;
		nextColorIndex = temp;
		temp = currentOpacityMax;
		currentOpacityMax = nextOpacityMax;
		nextOpacityMax = temp;
		temp = currentOpacityPhase;
		currentOpacityPhase = nextOpacityPhase;
		nextOpacityPhase = temp;
		temp = currentOpacityRate;
		currentOpacityRate = nextOpacityRate;
		nextOpacityRate = temp;
	}

	function drawGrid(
		grid,
		colorIndex,
		opacityMax,
		opacityPhase,
		opacityRate,
		weight,
		time,
		offsetX,
		offsetY,
		initialFade
	) {
		if (weight <= 0) return;
		for (let y = 0; y < rows; y++) {
			for (let x = 0; x < cols; x++) {
				const i = idx(x, y);
				if (!grid[i]) continue;
				const phase = opacityPhase[i];
				const rate = opacityRate[i];
				const maxOpacity = opacityMax[i];
				const fade = (Math.sin(time * rate + phase) + 1) / 2;
				const alpha = maxOpacity * fade * weight * initialFade;
				ctx.globalAlpha = alpha;
				ctx.fillStyle = palette[colorIndex[i]];
				ctx.fillRect(
					x * cellWidth + offsetX,
					y * cellHeight + offsetY,
					cellWidth,
					cellHeight
				);
			}
		}
	}

	function render(now, mix) {
		ctx.fillStyle = background;
		ctx.fillRect(0, 0, width, height);

		const time = now / 1000;
		const offsetX =
			(Math.sin(time * 0.028) + 0.4 * Math.sin(time * 0.013 + 1.2)) *
			cellBase *
			0.9;
		const offsetY =
			(Math.cos(time * 0.02) + 0.35 * Math.sin(time * 0.011 + 2.4)) *
			cellBase *
			0.25;

		const initialFade = Math.min(1, (now - startTime) / 3000);
		const currentWeight = 1 - mix;
		const nextWeight = mix;
		drawGrid(
			currentGrid,
			currentColorIndex,
			currentOpacityMax,
			currentOpacityPhase,
			currentOpacityRate,
			currentWeight,
			time,
			offsetX,
			offsetY,
			initialFade
		);
		drawGrid(
			nextGrid,
			nextColorIndex,
			nextOpacityMax,
			nextOpacityPhase,
			nextOpacityRate,
			nextWeight,
			time,
			offsetX,
			offsetY,
			initialFade
		);
		ctx.globalAlpha = 1;
	}

	function tick(now) {
		const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (!startTime) startTime = now;
		if (!reduce && !inTransition && now - lastUpdate > 5000) {
			lastUpdate = now;
			computeNext();
			transitionStart = now;
			inTransition = true;
		}

		let mix = 0;
		if (inTransition) {
			mix = Math.min(1, (now - transitionStart) / 5000);
			if (mix >= 1) {
				swapStates();
				inTransition = false;
				mix = 0;
			}
		}

		render(now, mix);
		if (three) {
			three.render(now / 1000);
		}
		requestAnimationFrame(tick);
	}

	const three = initThree(root, canvas);
	resize();
	requestAnimationFrame(tick);
	window.addEventListener("resize", resize);
}

function initThree(root, sourceCanvas) {
	const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
	renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
	renderer.domElement.style.position = "absolute";
	renderer.domElement.style.inset = "0";
	renderer.domElement.style.width = "100%";
	renderer.domElement.style.height = "100%";
	renderer.domElement.style.pointerEvents = "none";
	root.appendChild(renderer.domElement);

	const scene = new THREE.Scene();
	const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

	const texture = new THREE.CanvasTexture(sourceCanvas);
	texture.minFilter = THREE.LinearFilter;
	texture.magFilter = THREE.LinearFilter;

	const uniforms = {
		uTexture: { value: texture },
		uTime: { value: 0 },
		uResolution: { value: new THREE.Vector2(1, 1) },
		uScale: { value: 4.0 },
		uIntensity: { value: 0.006 }
	};

	const material = new THREE.ShaderMaterial({
		uniforms,
		transparent: true,
		vertexShader: `
			varying vec2 vUv;
			void main() {
				vUv = uv;
				gl_Position = vec4(position.xy, 0.0, 1.0);
			}
		`,
		fragmentShader: `
			precision highp float;
			varying vec2 vUv;
			uniform sampler2D uTexture;
			uniform float uTime;
			uniform vec2 uResolution;
			uniform float uScale;
			uniform float uIntensity;

			vec2 hexGrid(vec2 uv) {
				float s = uScale;
				vec2 p = uv * s;
				vec2 r = vec2(1.0, 1.7320508);
				vec2 h = r * 0.5;
				vec2 a = mod(p, r) - h;
				vec2 b = mod(p - h, r) - h;
				return (dot(a, a) < dot(b, b)) ? a : b;
			}

			void main() {
				vec2 uv = vUv;
				vec2 cell = hexGrid(uv + vec2(sin(uTime * 0.05), cos(uTime * 0.04)) * 0.02);
				float dist = length(cell);
				float edge = smoothstep(0.495, 0.492, dist);
				vec2 offset = normalize(cell + 0.0001) * uIntensity * edge;
				vec3 base = texture2D(uTexture, uv).rgb;
				vec3 displaced = texture2D(uTexture, uv + offset).rgb;
				vec3 color = mix(base, displaced, edge * 0.65);
				gl_FragColor = vec4(color, edge * 0.5);
			}
		`
	});

	const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
	scene.add(mesh);

	function resize(width, height, canvasWidth, canvasHeight) {
		renderer.setSize(width, height, false);
		texture.needsUpdate = true;
		uniforms.uResolution.value.set(canvasWidth, canvasHeight);
	}

	function render(time) {
		uniforms.uTime.value = time;
		texture.needsUpdate = true;
		renderer.render(scene, camera);
	}

	return { resize, render };
}

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", initLifeHero, { once: true });
} else {
	initLifeHero();
}
