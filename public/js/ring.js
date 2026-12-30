// The logo as five solid pieces that come apart. Drawn with WebGL, in screen pixels, over the About page.
// about.js says where each piece should be. This file makes the shape, moves it, lights it and lets people pull it.
const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, DEPTH = 1700;
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

/* ---------- Turning things (quaternions: x, y, z, w) ---------- */
export const turn = (x, y, z, a) => { const s = Math.sin(a / 2); return [x * s, y * s, z * s, Math.cos(a / 2)]; };
export const both = ([a, b, c, d], [e, f, g, h]) => [d * e + a * h + b * g - c * f, d * f - a * g + b * h + c * e, d * g + a * f - b * e + c * h, d * h - a * e - b * f - c * g];
export const spin = ([x, y, z, w], [a, b, c]) => { const tx = 2 * (y * c - z * b), ty = 2 * (z * a - x * c), tz = 2 * (x * b - y * a); return [a + w * tx + y * tz - z * ty, b + w * ty + z * tx - x * tz, c + w * tz + x * ty - y * tx]; };
export const between = (p, q, t) => { const s = p[0] * q[0] + p[1] * q[1] + p[2] * q[2] + p[3] * q[3] < 0 ? -1 : 1, r = p.map((v, i) => lerp(v, q[i] * s, t)), l = Math.hypot(...r) || 1; return r.map((v) => v / l); };

/* ---------- The shape: one piece, pointing up, with its middle at 0 ----------
   Sizes are shares of the ring's outer edge. OUT and IN are the same as in the logo. */
export const MID = 0.745; const OUT = 1, IN = 0.489, GAP = 0.03, ROUND = 0.062, THICK = 0.36;
export function piece(arc = 26, soft = 6) {
  const edge = [], half = (r) => Math.PI / 5 - Math.asin((GAP + ROUND) / r), r1 = OUT - ROUND, r0 = IN + ROUND, a1 = half(r1), a0 = half(r0), at = (r, a) => [r * Math.sin(a), r * Math.cos(a) - MID], side = Math.PI / 5;
  // Around the outline: a point well inside the edge, and which way is out from there.
  const corner = (p, from, to) => { for (let i = 1; i < soft; i++) { const a = lerp(from, to, i / soft); edge.push([p, [Math.sin(a), Math.cos(a)]]); } };
  for (let i = 0; i <= arc; i++) { const a = lerp(-a1, a1, i / arc); edge.push([at(r1, a), [Math.sin(a), Math.cos(a)]]); }
  corner(at(r1, a1), a1, Math.PI / 2 + side);
  edge.push([at(r1, a1), [Math.cos(side), -Math.sin(side)]], [at(r0, a0), [Math.cos(side), -Math.sin(side)]]);
  corner(at(r0, a0), Math.PI / 2 + side, Math.PI + a0);
  for (let i = 0; i <= arc; i++) { const a = lerp(a0, -a0, i / arc); edge.push([at(r0, a), [-Math.sin(a), -Math.cos(a)]]); }
  corner(at(r0, -a0), Math.PI - a0, TAU - Math.PI / 2 - side);
  edge.push([at(r0, -a0), [-Math.cos(side), -Math.sin(side)]], [at(r1, -a1), [-Math.cos(side), -Math.sin(side)]]);
  corner(at(r1, -a1), TAU - Math.PI / 2 - side, TAU - a1);
  const v = [], f = [], n = edge.length, flat = THICK / 2 - ROUND, rows = [];
  // From the front face, around the rounded rim, to the back face.
  for (let i = 0; i <= soft; i++) rows.push([Math.PI / 2 * (1 - i / soft), flat]);
  for (let i = 0; i <= soft; i++) rows.push([-Math.PI / 2 * (i / soft), -flat]);
  for (const [a, z] of rows) { const c = Math.cos(a), s = Math.sin(a); for (const [p, o] of edge) v.push(p[0] + o[0] * ROUND * c, p[1] + o[1] * ROUND * c, z + s * ROUND, o[0] * c, o[1] * c, s); }
  for (let r = 0; r < rows.length - 1; r++) for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = r * n + i, b = r * n + j, c = a + n, d = b + n; f.push(a, b, c, b, d, c); }
  const inner = arc + 1 + (soft - 1) + 2 + (soft - 1), last = (rows.length - 1) * n; // the outer and inner arcs have the same number of points
  for (let i = 0; i < arc; i++) { const a = i, b = i + 1, c = inner + arc - i, d = c - 1; f.push(a, c, b, b, c, d, last + a, last + b, last + c, last + b, last + d, last + c); }
  return { v: new Float32Array(v), f: new Uint16Array(f), n };
}

const VERT = `attribute vec3 p;attribute vec3 n;uniform vec4 q;uniform vec4 at;uniform vec2 view;uniform mediump vec4 shade;varying vec3 N;varying vec3 L;varying vec3 W;
vec3 r(vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void main(){vec3 w=at.xyz+r(p)*at.w;if(shade.w>0.){float k=w.z-shade.z;w=vec3(w.xy+shade.xy*k,shade.z);}
float d=1.-w.z/${DEPTH}.;N=r(n);L=p;W=w;gl_Position=vec4(w.x*2./view.x,w.y*2./view.y,-w.z/6000.*d,d);}`;
const FRAG = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec3 N;varying vec3 L;varying vec3 W;uniform vec3 light;uniform vec3 dark;uniform vec4 fog;uniform mediump vec4 shade;uniform sampler2D art;uniform float ink;
void main(){if(shade.w>0.){gl_FragColor=vec4(dark*shade.w,shade.w);return;}
vec3 n=normalize(N);vec3 v=normalize(vec3(-W.xy,${DEPTH}.-W.z));vec3 key=normalize(vec3(-.45,.75,.85));vec3 h=normalize(key+v);
float d=dot(n,key)*.5+.5;d=d*d;float sky=n.y*.5+.5;float glint=pow(max(dot(n,h),0.),42.);float rim=pow(1.-max(dot(n,v),0.),3.);
float edge=1.-smoothstep(.9,1.,abs(n.z));vec3 c=light*(.6+.4*d+.08*sky);c=mix(dark,c,clamp(.45+d*.9,0.,1.));c+=vec3(1.)*(glint*(.1+.4*edge)+rim*.14*sky);
vec2 uv=L.xy/.36+.5;if(ink>0.&&L.z>${(THICK / 2 - 0.004).toFixed(3)}&&uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.)c=mix(c,dark,texture2D(art,vec2(uv.x,1.-uv.y)).a*ink);
gl_FragColor=vec4(mix(c,fog.rgb,fog.a),1.);}`;

// pieces: [{ light, dark, art }], art is an <svg> string. aim(i, out) fills in where piece i belongs right now.
export function mountRing(canvas, pieces, aim, { calm = false } = {}) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true }); if (!gl) return null;
  const compile = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }, prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog); const U = Object.fromEntries(['q', 'at', 'view', 'shade', 'light', 'dark', 'fog', 'art', 'ink'].map((k) => [k, gl.getUniformLocation(prog, k)]));
  const mesh = piece(); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, mesh.v, gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.f, gl.STATIC_DRAW);
  for (const [k, off] of [['p', 0], ['n', 12]]) { const a = gl.getAttribLocation(prog, k); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 3, gl.FLOAT, false, 24, off); }
  gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const all = pieces.map((p) => ({ light: rgb(p.light), dark: rgb(p.dark), now: null, to: { x: 0, y: 0, z: 0, s: 1, q: [0, 0, 0, 1], fog: 0, ink: 0 }, ox: 0, oy: 0, oz: 0, vx: 0, vy: 0, vz: 0, tw: 0, vt: 0, tex: null }));
  pieces.forEach((p, i) => { const img = new Image(256, 256); img.onload = () => { if (dead) return; const c = document.createElement('canvas'); c.width = c.height = 256; c.getContext('2d').drawImage(img, 0, 0, 256, 256); const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); all[i].tex = t; wake(); }; img.src = `data:image/svg+xml,${encodeURIComponent(p.art)}`; });

  let w = 0, h = 0, dead = false, running = false, last = 0, held = null, clock = 0, bg = [1, 1, 1], wall = -260;
  const size = () => { const d = Math.min(2, devicePixelRatio || 1); w = canvas.clientWidth; h = canvas.clientHeight; canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); gl.viewport(0, 0, canvas.width, canvas.height); wake(); };
  function step(dt) {
    clock += dt; let busy = 0;
    all.forEach((p, i) => {
      const t = p.to; aim(i, t, clock);
      if (!p.now || calm) p.now = { ...t, q: [...t.q] };
      else { const n = p.now, k = 1 - Math.exp(-dt * 9); for (const key of ['x', 'y', 'z', 's', 'fog', 'ink']) { busy = Math.max(busy, Math.abs(t[key] - n[key]) / (key === 'fog' || key === 'ink' ? 0.01 : 1)); n[key] = lerp(n[key], t[key], k); } n.q = between(n.q, t.q, k); }
      if (held?.i === i) { p.ox = lerp(p.ox, held.dx, 0.5); p.oy = lerp(p.oy, held.dy, 0.5); p.oz = lerp(p.oz, 130, 0.2); p.tw = lerp(p.tw, clamp(held.dx / 500, -0.7, 0.7), 0.2); p.vx = p.vy = p.vz = p.vt = 0; }
      else for (const [o, v] of [['ox', 'vx'], ['oy', 'vy'], ['oz', 'vz'], ['tw', 'vt']]) { p[v] += (-p[o] * 95 - p[v] * 10.5) * dt; p[o] += p[v] * dt; busy = Math.max(busy, Math.abs(p[o]) * (o === 'tw' ? 60 : 1), Math.abs(p[v]) * 0.05); }
    });
    return busy;
  }
  const place = (p) => [p.now.x + p.ox - w / 2, h / 2 - (p.now.y + p.oy - scrollY), p.now.z + p.oz];
  function paint() {
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniform2f(U.view, w, h);
    const seen = all.map((p) => ({ p, at: place(p) })).filter(({ p, at }) => Math.abs(at[1]) < h / 2 + p.now.s * 1.2 + 200);
    const one = ({ p, at }) => { gl.uniform4f(U.q, ...(p.tw ? both(turn(0, 1, 0, p.tw), p.now.q) : p.now.q)); gl.uniform4f(U.at, ...at, p.now.s); gl.uniform3f(U.dark, ...p.dark); gl.drawElements(gl.TRIANGLES, mesh.f.length, gl.UNSIGNED_SHORT, 0); };
    // Shadows: the shape pressed flat on the wall many times, a little apart, so the edge is soft.
    gl.disable(gl.DEPTH_TEST);
    for (let i = 0; i < 28; i++) { const a = i * 2.4, r = 0.17 * Math.sqrt((i + 0.5) / 28); gl.uniform4f(U.shade, 0.1 + Math.cos(a) * r, -0.3 + Math.sin(a) * r, wall, 0.0072); seen.filter((x) => x.p.now.fog < 0.4).forEach(one); }
    gl.enable(gl.DEPTH_TEST); gl.uniform4f(U.shade, 0, 0, 0, 0);
    for (const x of seen) { gl.uniform3f(U.light, ...x.p.light); gl.uniform4f(U.fog, ...bg, x.p.now.fog); gl.uniform1f(U.ink, x.p.tex ? x.p.now.ink : 0); if (x.p.tex) gl.bindTexture(gl.TEXTURE_2D, x.p.tex); one(x); }
  }
  function frame(t) {
    if (dead || document.hidden) { running = false; return; }
    const dt = Math.min(0.033, (t - last) / 1000 || 0.016); last = t; const busy = step(dt); paint();
    if (calm && busy < 0.2 && !held) { running = false; return; }
    requestAnimationFrame(frame);
  }
  const wake = () => { if (!running && !dead) { running = true; last = performance.now(); requestAnimationFrame(frame); } };
  // Which piece is under this point of the window? The nearest one to the reader wins.
  function find(x, y) { let best = -1, z = -1e9; all.forEach((p, i) => { if (!p.now || p.now.fog > 0.4) return; const at = place(p), k = 1 / (1 - at[2] / DEPTH), d = Math.hypot(w / 2 + at[0] * k - x, h / 2 - at[1] * k - y); if (d < p.now.s * k * 0.34 && at[2] > z) { best = i; z = at[2]; } }); return best; }
  const seen = new ResizeObserver(size); seen.observe(canvas); document.addEventListener('visibilitychange', wake);
  return {
    find, wake,
    back: (c) => { bg = c; }, depth: (z) => { wall = z; },
    hold: (i, dx, dy) => { held = i < 0 ? null : { i, dx, dy }; wake(); },
    // A little jump toward the reader. Used for taps and for the finish.
    hop: (i, power = 1) => { all[i].vz += 900 * power; all[i].vt += 5 * power; wake(); },
    stop: () => { dead = true; seen.disconnect(); document.removeEventListener('visibilitychange', wake); gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
}
