const DROPS = 8; // drops that follow the pointer
const FRAGMENT = `
precision highp float;
uniform sampler2D uText;      // the word, blurred
uniform vec3 uDrops[${DROPS}]; // x, y, radius
uniform vec2 uSize;
uniform float uTime, uUnit;

// 1. One field: how much metal is at this pixel?
float field(vec2 p) {
  vec2 wave = vec2(sin(p.y / uUnit * 5. + uTime * 1.7), cos(p.x / uUnit * 4. + uTime * 1.3)) * uUnit * .008;
  vec4 word = texture2D(uText, (p + wave) / uSize);
  float f = word.r * .55 + word.g * .75;
  for (int i = 0; i < ${DROPS}; i++) {
    vec2 d = p - uDrops[i].xy;
    float r2 = uDrops[i].z * uDrops[i].z;
    f += .6 * r2 / (dot(d, d) + .5 * r2 + 1.);
  }
  return f;
}

// 4. What the metal reflects: bright sky, dark horizon, warm ground
vec3 room(vec3 r) {
  float y = r.y + .12 * sin(r.x * 4. + uTime * .6);
  vec3 sky = mix(vec3(.62, .68, 1.), vec3(1.), smoothstep(.05, .75, y));
  vec3 ground = mix(vec3(.03, .03, .09), vec3(.98, .52, .78), smoothstep(-.02, -.8, y));
  vec3 c = mix(ground, sky, smoothstep(-.03, .05, y));
  return c + pow(max(0., dot(r, normalize(vec3(-.45, .6, .65)))), 40.) * 1.5;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y);
  float f = field(p), e = uUnit * .008;

  // 2. Keep only the pixels above the limit
  float edge = smoothstep(.5, .53, f);

  // 3. The slope of the field is the surface normal
  vec2 slope = vec2(field(p + vec2(e, 0)) - field(p - vec2(e, 0)), field(p + vec2(0, e)) - field(p - vec2(0, e))) / (2. * e);
  float height = sqrt(clamp((f - .5) * 1.6, .0, 1.)) + .06;
  vec3 n = normalize(vec3(-slope.x, slope.y, height * 9. / uUnit));

  vec3 color = room(reflect(vec3(0, 0, -1), n));
  gl_FragColor = vec4(color * edge, edge);
}`;

function liquidMetal(canvas, text) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, preserveDrawingBuffer: true });
  if (!gl) return null;

  const program = gl.createProgram();
  const add = (type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  };
  add(gl.VERTEX_SHADER, "attribute vec2 a; void main() { gl_Position = vec4(a, 0, 1); }");
  add(gl.FRAGMENT_SHADER, FRAGMENT);
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const uniform = (name) => gl.getUniformLocation(program, name);
  const u = { drops: uniform("uDrops"), size: uniform("uSize"), time: uniform("uTime"), unit: uniform("uUnit") };

  let W, H, unit;

  // Draw the word twice, a little blurred (red) and very blurred (green)
  function resize() {
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    W = canvas.width = Math.round(canvas.clientWidth * ratio);
    H = canvas.height = Math.round(canvas.clientHeight * ratio);
    unit = Math.min(W, H * 1.6);
    const word = document.createElement("canvas");
    word.width = W;
    word.height = H;
    const c = word.getContext("2d");
    c.fillStyle = "#000";
    c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = "lighter";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "900 100px system-ui, sans-serif";
    c.font = `900 ${(100 * unit * 0.84) / c.measureText(text).width}px system-ui, sans-serif`;
    for (const [color, blur] of [["#f00", 0.012], ["#0f0", 0.05]]) {
      // only the shadow lands on the canvas, that is a blur every browser has
      c.shadowColor = color;
      c.shadowBlur = unit * blur * 2;
      c.shadowOffsetX = W * 2;
      c.fillText(text, W / 2 - W * 2, H / 2);
    }
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, word);
    for (const [key, value] of [["MIN_FILTER", "LINEAR"], ["MAG_FILTER", "LINEAR"], ["WRAP_S", "CLAMP_TO_EDGE"], ["WRAP_T", "CLAMP_TO_EDGE"]]) {
      gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${key}`], gl[value]);
    }
    gl.viewport(0, 0, W, H);
  }

  // drops: [x, y, radius] from 0 to 1, x and y of the canvas, radius of the word size
  function draw(seconds, drops) {
    gl.uniform3fv(u.drops, drops.flatMap(([x, y, r]) => [x * W, y * H, r * unit]));
    gl.uniform2f(u.size, W, H);
    gl.uniform1f(u.time, seconds);
    gl.uniform1f(u.unit, unit);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  resize();
  return { draw, resize };
}

/* Demo: a chain of drops follows the pointer */
document.querySelectorAll(".metal").forEach((box) => {
  const canvas = box.querySelector("canvas");
  const metal = liquidMetal(canvas, box.dataset.text);
  if (!metal) return box.classList.add("no-webgl");

  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const drops = Array.from({ length: DROPS }, (_, i) => [0.5, 0.5, 0.055 - i * 0.004]);
  let pointer = null;
  let visible = true;
  let frame = 0;

  box.addEventListener("pointermove", (e) => {
    const area = canvas.getBoundingClientRect();
    pointer = [(e.clientX - area.left) / area.width, (e.clientY - area.top) / area.height];
  });
  box.addEventListener("pointerleave", () => (pointer = null));

  function loop(ms) {
    frame = 0;
    const t = ms / 1000;
    let [x, y] = pointer || [0.5 + Math.sin(t * 0.7) * 0.36, 0.5 + Math.sin(t * 1.1) * 0.24];
    for (const drop of drops) {
      drop[0] += (x - drop[0]) * 0.22;
      drop[1] += (y - drop[1]) * 0.22;
      [x, y] = drop;
    }
    metal.draw(t, drops);
    start();
  }
  function start() {
    if (calm.matches) metal.draw(0, drops.map(() => [0, 0, 0])); // one still frame
    else if (visible && !frame) frame = requestAnimationFrame(loop);
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    start();
  }).observe(box);
  new ResizeObserver(() => {
    metal.resize();
    start();
  }).observe(canvas);
  calm.addEventListener("change", start);
});
