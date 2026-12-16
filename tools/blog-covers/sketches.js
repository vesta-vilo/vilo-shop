/*
 * Cover sketches for the Vilo blog.
 *
 * Adapted from Kjetil Midtgarden Golid's p5ycho sketches
 * (https://github.com/kgolid/p5ycho, https://generated.space), MIT License,
 * Copyright (c) 2017 Kjetil Midtgarden Golid. See LICENSE-p5ycho.txt.
 *
 * Changes from the originals: fixed 1600x1000 canvas, seeded random and noise,
 * each sketch runs to completion inside setup() instead of animating, and the
 * colors use the Vilo palette. One sketch per blog pillar.
 */
(function () {
  const W = 1600;
  const H = 1000;
  const PAPER = '#ECEAE3';
  const NAVY = [41, 61, 98];

  const params = new URLSearchParams(location.search);
  const name = params.get('sketch') || 'smokerings';
  const seed = Number(params.get('seed') || 1);

  function start(p) {
    p.createCanvas(W, H);
    p.pixelDensity(1);
    p.randomSeed(seed);
    p.noiseSeed(seed);
    p.noLoop();
  }

  const sketches = {
    // Sleep Optimization. From "blanket3".
    blanket(p) {
      p.setup = function () {
        start(p);
        p.colorMode(p.HSB);
        p.background(PAPER);
        const n = 1300;
        const base = p.random([190, 200, 210, 220]);
        const pnts = [];
        for (let i = 0; i < n; i++) pnts.push({ x: i + 150, y: 1, px: i + 150, py: 0 });
        while (pnts[0].y <= H) {
          for (let i = 0; i < n; i++) {
            const q = pnts[i];
            p.stroke((q.y * 0.03 + base + (i / n) * 55) % 360, 45, 55, 0.07);
            p.line(q.px, q.py, q.x, q.y);
            q.px = q.x;
            q.py = q.y;
            q.x += p.noise(i / 200, q.y / 350) * 2 - 1;
            q.y++;
          }
        }
      };
    },

    // Deep Sleep & REM. From "smokerings".
    smokerings(p) {
      p.setup = function () {
        start(p);
        p.background(PAPER);
        p.strokeWeight(2);
        p.stroke(NAVY[0], NAVY[1], NAVY[2], 60);
        p.noFill();
        const ox = p.random(10000);
        const oy = p.random(10000);
        const oz = p.random(10000);
        const dim = p.random(0.3, 0.55);
        p.translate(W / 2, H / 2);
        for (let i = 0; i < 50; i++) {
          p.beginShape();
          for (let angle = 0; angle < 360; angle += 3) {
            const r = p.radians(angle);
            const nz = p.noise(ox + p.cos(r) * dim, oy + p.sin(r) * dim, oz + 0.02 * i);
            const radius = 340 + p.map(nz, 0, 1, -200, 200);
            p.vertex(radius * p.cos(r), radius * p.sin(r));
          }
          p.endShape(p.CLOSE);
        }
      };
    },

    // Recovery & Readiness. From "horizon4".
    horizon(p) {
      p.setup = function () {
        start(p);
        p.background(PAPER);
        p.noStroke();
        p.colorMode(p.HSB);
        p.blendMode(p.MULTIPLY);
        const palettes = [
          [215, 205, 345, 225, 200, 235],
          [200, 228, 212, 340, 220, 205],
          [222, 350, 208, 232, 198, 216],
        ];
        const palette = p.random(palettes);
        const initial_size = 5;
        const initial_deviation = 280;
        const deviation = 80;
        let points;

        const move_nearby = function (pnt, sd) {
          pnt.x = p.randomGaussian(pnt.x, pnt.z * sd);
          pnt.y = p.randomGaussian(pnt.y, pnt.z * sd);
        };
        const midpoint = function (p1, p2, sd) {
          const p3 = p.createVector((p1.x + p2.x) / 2, (p1.y + p2.y) / 2, ((p1.z + p2.z) / 2) * 0.45 * p.random(0.1, 3));
          move_nearby(p3, sd);
          return p3;
        };
        const init = function (ypos) {
          points = [];
          for (let i = 0; i < initial_size; i++) {
            const vec = p.createVector((i / (initial_size - 1)) * W, ypos, p.random(-1, 1));
            move_nearby(vec, initial_deviation);
            points.push(vec);
          }
          for (let b = 0; b < 8; b++) {
            for (let i = points.length - 1; i > 0; i--) points.splice(i, 0, midpoint(points[i - 1], points[i], initial_deviation));
          }
        };
        const update = function () {
          const c = points.map((v) => v.copy());
          for (let b = 0; b < 8; b++) for (let i = 0; i < c.length; i++) move_nearby(c[i], deviation);
          return c;
        };

        for (let h = 0; h < 6; h++) {
          init(h * 200 - 60);
          p.fill(palette[h], 36, 96, 0.011);
          for (let i = 0; i < 45; i++) {
            const current = update();
            p.beginShape();
            p.vertex(0, current[0].y);
            for (let k = 0; k < current.length; k++) p.vertex(current[k].x, current[k].y);
            p.vertex(W, current[current.length - 1].y);
            p.vertex(W, H);
            p.vertex(0, H);
            p.endShape(p.CLOSE);
          }
        }
      };
    },

    // HRV & Cardiovascular Health. From "trace" (Map Trace).
    trace(p) {
      p.setup = function () {
        start(p);
        p.background(PAPER);
        p.noFill();
        p.stroke(NAVY[0], NAVY[1], NAVY[2], 19);
        p.strokeWeight(0.8);
        const sets = 8;
        const per_set = 3000;
        const ox = p.random(1000);
        const oy = p.random(1000);
        const xs = new Float32Array(sets * per_set);
        const ys = new Float32Array(sets * per_set);
        const as = new Float32Array(sets * per_set);
        for (let i = 0; i < xs.length; i++) {
          xs[i] = p.randomGaussian(W / 2, 210);
          ys[i] = p.randomGaussian(H / 2, 130);
          as[i] = p.random(p.TWO_PI);
        }
        for (let frame = 0; frame < 650; frame++) {
          for (let i = 0; i < xs.length; i++) {
            const index = Math.floor(i / per_set);
            xs[i] += Math.cos(as[i]);
            ys[i] += Math.sin(as[i]);
            const nx = 2.4 * p.map(xs[i], 0, W, -1, 1);
            const ny = 1.5 * p.map(ys[i], 0, H, -1, 1);
            const nval = (p.noise(nx + ox, ny + oy) + 0.045 * (index - sets / 2)) % 1;
            as[i] += 3 * p.map(nval, 0, 1, -1, 1);
            if (nval > 0.482 && nval < 0.518) p.point(xs[i], ys[i]);
          }
        }
      };
    },

    // Stress & Nervous System. From "perlin" (Perlin Noise Flowfield).
    flowfield(p) {
      p.setup = function () {
        start(p);
        p.background(PAPER);
        p.stroke(NAVY[0], NAVY[1], NAVY[2], 14);
        const n = 800;
        const zoom = p.random(90, 140);
        const mod = (x, m) => ((x % m) + m) % m;
        const particles = [];
        for (let i = 0; i < n; i++) particles.push({ x: p.random(W), y: p.random(H), vx: 0, vy: 0 });
        let t = 0;
        for (let frame = 0; frame < 2600; frame++) {
          for (let i = 0; i < n; i++) {
            const q = particles[i];
            p.point(q.x, q.y);
            q.x = mod(q.x + q.vx, W);
            q.y = mod(q.y + q.vy, H);
            const a = p.noise(i, t) * p.TWO_PI;
            const f = p.noise(q.x / zoom, q.y / zoom) * p.TWO_PI;
            q.vx = (Math.cos(a) + 2 * Math.cos(f)) * 3;
            q.vy = (Math.sin(a) + 2 * Math.sin(f)) * 3;
          }
          t += 0.002;
        }
      };
    },

    // Women's Health. From "topography".
    topography(p) {
      p.setup = function () {
        start(p);
        p.background(PAPER);
        p.stroke(NAVY[0], NAVY[1], NAVY[2]);
        const rings = 36;
        const spacing = -10;
        const magnitude = 96;
        const noise_delta = 17;
        const noise_radius = 0.3;
        const ox = p.random(10000);
        const oy = p.random(10000);
        const cols = ['#E5A79A', '#EBB9A2', '#EFCFB3', '#E6DCC4', '#C5D8CD', '#A9C3CF'];
        let arr = [];
        for (let i = 0; i < 360; i++) arr.push(0);

        const getNoise = function (radian, dim) {
          const r = radian % p.TWO_PI;
          return p.noise(ox + p.cos(r) * (noise_radius + dim / 200), oy + p.sin(r) * (noise_radius + dim / 200), dim);
        };

        p.push();
        p.translate(p.randomGaussian(W / 2, 220), p.randomGaussian(H / 2, 130));
        for (let i = 0; i < rings; i++) {
          p.strokeWeight(i % 6 === 0 ? 2 : 1);
          p.fill(cols[p.floor((i / rings) * cols.length)]);
          const new_arr = [];
          p.beginShape();
          for (let ang = 0; ang < 360; ang++) {
            const rad = p.radians(ang);
            const new_radius = spacing + arr[ang] + getNoise(rad, i * noise_delta) * magnitude;
            p.vertex(new_radius * p.cos(rad), new_radius * p.sin(rad));
            new_arr[ang] = new_radius;
          }
          p.beginContour();
          for (let ang = 0; ang < 360; ang++) {
            const rad = p.radians(359 - ang);
            p.vertex(arr[359 - ang] * p.cos(rad), arr[359 - ang] * p.sin(rad));
          }
          p.endContour();
          p.endShape(p.CLOSE);
          arr = new_arr;
        }
        p.pop();

        p.strokeWeight(1);
        for (let i = 0; i < 120; i++) {
          const x = p.random(20, W - 20);
          const y = p.random(20, H - 20);
          p.line(x - 5, y, x + 5, y);
          p.line(x, y - 5, x, y + 5);
        }
        p.stroke(NAVY[0], NAVY[1], NAVY[2], 70);
        for (let y = 200; y < H; y += 200) p.line(0, y, W, y);
        for (let x = 200; x < W; x += 200) p.line(x, 0, x, H);
      };
    },

    // Circadian Rhythm & Daily Habits. From "stripes2" (Stripe Sphere).
    stripes(p) {
      p.setup = function () {
        start(p);
        p.background('#1F2E4B');
        const rows = 40;
        const radius = 400;
        const min_length = 10;
        const max_length = 100;
        const space = 19;
        const colors = ['#E8D9B5', '#E79B8A', '#A9D0C6', '#8D97A8'];
        const stripes = [];
        for (let i = 0; i < rows; i++) {
          const ypos = ((i + 0.5) / rows) * (radius * 2) - radius;
          const row_length = 2 * p.sqrt(radius * radius - ypos * ypos);
          let length = p.random(min_length, max_length);
          let s = -0.5 * row_length;
          let e = s + length;
          while (e < row_length / 2 - space - min_length) {
            stripes.push({ y: ypos, start: s, end: e });
            length = p.random(min_length, max_length);
            s = e + space;
            e = s + length;
          }
          stripes.push({ y: ypos, start: s, end: row_length / 2 });
        }
        p.translate(W / 2, H / 2);
        p.rotate(p.random(p.PI));
        for (const stripe of stripes) {
          p.strokeWeight(14);
          p.stroke(p.random(colors));
          p.line(stripe.start, stripe.y, stripe.end, stripe.y);
          p.strokeWeight(6);
          p.stroke(p.random(colors));
          p.line(stripe.start, stripe.y, stripe.end, stripe.y);
        }
      };
    },

    // Wearables & Health Intelligence. From "hypo4" (Hypotrochoids), with the
    // geometry helpers from utils/elementsjs.
    hypo(p) {
      const dist = (a, b) => Math.sqrt(Math.pow(a[0] - b[0], 2) + Math.pow(a[1] - b[1], 2));
      const angle_of = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]);
      const at = (a, d, rad) => [a[0] + d * Math.cos(rad), a[1] + d * Math.sin(rad)];
      const towards = (a, d, b) => at(a, d, angle_of(a, b));
      const circles = function (p1, r1, p2, r2) {
        const d = dist(p1, p2);
        if (d > r1 + r2 || d < Math.abs(r1 - r2) || (d === 0 && r1 === r2)) return [];
        const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
        const b = Math.sqrt(4 * d * d * r1 * r1 - Math.pow(d * d - r2 * r2 + r1 * r1, 2)) / d;
        return at(p1, r1, angle_of(p1, p2) + angle_of([0, 0], [a, b]));
      };

      p.setup = function () {
        start(p);
        p.background(PAPER);
        p.noFill();
        p.stroke(NAVY[0], NAVY[1], NAVY[2], 22);

        const a1_pos = [-100, -200];
        const a1_radius = p.random(60, 80);
        let a1_angle = p.random(Math.PI * 2);
        const b1_pos = [150, -250];
        const b1_radius = p.random(70, 100);
        let b1_angle = p.random(Math.PI * 2);
        const a2_pos = [1500, 100];
        const a2_radius = p.random(50, 70);
        let a2_angle = p.random(Math.PI * 2);
        const b2_pos = [p.random(1350, 1550), p.random(450, 550)];
        const b2_radius = p.random(60, 80);
        let b2_angle = p.random(Math.PI * 2);
        let d_pin = null;
        let d_old = null;

        const update = function () {
          a1_angle += 0.05 / 10;
          b1_angle += 0.04383 / 10;
          const a1 = at(a1_pos, a1_radius, a1_angle);
          const b1 = at(b1_pos, b1_radius, b1_angle);
          const c1 = towards(a1, 600, circles(a1, 410, b1, 362));
          a2_angle += -0.04383 / 20;
          b2_angle += -0.05 / 20;
          const a2 = at(a2_pos, a2_radius, a2_angle);
          const b2 = at(b2_pos, b2_radius, b2_angle);
          const c2 = towards(a2, 580, circles(a2, 380, b2, 422));
          d_old = d_pin;
          d_pin = circles(c1, 600, c2, 750);
        };

        p.translate(100, 130);
        p.scale(1.8);
        p.translate(-50, -560);
        update();
        for (let i = 0; i < 260000; i++) {
          update();
          if (d_old && d_old.length && d_pin.length && dist(d_old, d_pin) < 40) p.line(d_old[0], d_old[1], d_pin[0], d_pin[1]);
        }
      };
    },
  };

  new p5(sketches[name] || sketches.smokerings);
})();
