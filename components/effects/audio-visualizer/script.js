// Audio Visualizer: Web Audio's AnalyserNode turns sound into numbers (FFT),
// and every number becomes one bar around a ring.
document.querySelectorAll(".viz").forEach((root) => {
  const canvas = root.querySelector(".viz-canvas");
  const ctx = canvas.getContext("2d");
  const status = root.querySelector(".viz-status");
  const audioEl = root.querySelector(".viz-audio");
  const BARS = 96; // bars around the ring (mirrored left/right)
  const FFT = 512; // analyser size: FFT / 2 frequency bins
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let audio, analyser, speaker, freq, wave, beat = null, mic = null, fileSrc = null;

  // 1. One AudioContext, one AnalyserNode. Anything connected to it gets measured.
  function setup() {
    if (audio) return audio.resume();
    audio = new AudioContext();
    analyser = audio.createAnalyser();
    analyser.fftSize = FFT;
    analyser.smoothingTimeConstant = calm ? 0.9 : 0.8;
    speaker = audio.createGain(); // analyser → speaker → your speakers
    analyser.connect(speaker).connect(audio.destination);
    freq = new Uint8Array(analyser.frequencyBinCount); // 0-255 per frequency
    wave = new Uint8Array(analyser.fftSize); // 0-255 per sample (128 = silence)
    return audio.resume();
  }

  function stopAll() {
    if (beat) { clearInterval(beat.timer); beat.out.disconnect(); beat = null; }
    if (mic) { mic.stream.getTracks().forEach((t) => t.stop()); mic.node.disconnect(); mic = null; }
    audioEl.pause();
    speaker.gain.value = 1;
    root.querySelectorAll("[aria-pressed]").forEach((b) => b.setAttribute("aria-pressed", "false"));
  }

  // 2a. A tiny built-in beat made with oscillators, so the demo works with no file.
  function playBeat() {
    const out = audio.createGain();
    out.gain.value = 0.5;
    out.connect(analyser);
    const bass = [55, 55, 65.4, 49];
    let step = 0;
    const tick = () => {
      const t = audio.currentTime + 0.05;
      const s = step++ % 16;
      if (s % 4 === 0) hit("sine", 150, 40, 0.9, 0.35, t); // kick: a falling sine
      if (s % 8 === 4) noise(0.5, 0.18, t, 1200); // snare
      if (s % 2 === 1) noise(0.18, 0.04, t, 7000); // hi-hat
      if (s % 4 === 2) hit("sawtooth", bass[(step >> 4) % 4], bass[(step >> 4) % 4], 0.25, 0.3, t);
    };
    function hit(type, f0, f1, vol, len, t) {
      const o = audio.createOscillator(), g = audio.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f0, t);
      o.frequency.exponentialRampToValueAtTime(f1, t + len);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + len);
      o.connect(g).connect(out);
      o.start(t);
      o.stop(t + len);
    }
    function noise(vol, len, t, hp) {
      const buf = audio.createBuffer(1, audio.sampleRate * len, audio.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const n = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain();
      n.buffer = buf;
      f.type = "highpass";
      f.frequency.value = hp;
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + len);
      n.connect(f).connect(g).connect(out);
      n.start(t);
    }
    beat = { out, timer: setInterval(tick, 125) }; // 16th notes at 120 BPM
  }

  root.addEventListener("click", async (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const was = btn.getAttribute("aria-pressed") === "true";
    await setup();
    stopAll();
    if (was) { status.textContent = "Stopped"; return; }
    btn.setAttribute("aria-pressed", "true");
    if (btn.dataset.action === "beat") {
      playBeat();
      status.textContent = "Playing the built-in beat";
    } else {
      try {
        // 2b. The microphone: not sent to the speakers, only measured.
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const node = audio.createMediaStreamSource(stream);
        node.connect(analyser);
        speaker.gain.value = 0; // measured, not played: no feedback loop
        mic = { stream, node };
        status.textContent = "Listening to your microphone";
      } catch {
        btn.setAttribute("aria-pressed", "false");
        status.textContent = "Microphone blocked (it needs HTTPS and permission)";
      }
    }
  });

  // 2c. Your own song: an <audio> element connected through the analyser.
  root.querySelector("[data-action=file]").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    await setup();
    stopAll();
    if (!fileSrc) fileSrc = audio.createMediaElementSource(audioEl);
    fileSrc.connect(analyser);
    audioEl.src = URL.createObjectURL(file);
    audioEl.hidden = false;
    audioEl.play();
    status.textContent = `Playing ${file.name}`;
  });

  // 3. Draw: frequencies → bars around the ring, waveform → wobbly inner line.
  function draw() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = canvas.clientWidth * dpr;
    if (canvas.width !== w) canvas.width = canvas.height = w;
    ctx.clearRect(0, 0, w, w);
    const c = w / 2, R = w * 0.24;
    const css = getComputedStyle(root);
    const from = css.getPropertyValue("--viz-from").trim() || "#f472b6";
    const to = css.getPropertyValue("--viz-to").trim() || "#818cf8";
    if (analyser) { analyser.getByteFrequencyData(freq); analyser.getByteTimeDomainData(wave); }

    // bass = average of the lowest bins; it scales the center circle
    let bass = 0;
    if (freq) { for (let i = 0; i < 8; i++) bass += freq[i]; bass /= 8 * 255; }
    const pulse = calm ? 1 : 1 + bass * 0.18;

    const grad = ctx.createLinearGradient(0, c - R * 2, 0, c + R * 2);
    grad.addColorStop(0, from);
    grad.addColorStop(1, to);
    ctx.lineCap = "round";
    ctx.lineWidth = (Math.PI * 2 * R) / (BARS * 2) * 0.55;
    ctx.strokeStyle = grad;
    for (let i = 0; i < BARS; i++) {
      // low frequencies near the top, mirrored on both sides; bins spread on a log-ish curve
      const bin = Math.floor(Math.pow(i / BARS, 1.6) * (FFT / 2) * 0.7);
      const v = freq ? freq[bin] / 255 : 0;
      const len = R * 0.06 + v * v * R * 0.95;
      for (const side of [1, -1]) {
        const a = -Math.PI / 2 + side * (i + 0.5) * (Math.PI / BARS);
        const x = Math.cos(a), y = Math.sin(a);
        ctx.beginPath();
        ctx.moveTo(c + x * R * pulse, c + y * R * pulse);
        ctx.lineTo(c + x * (R * pulse + len), c + y * (R * pulse + len));
        ctx.stroke();
      }
    }

    // waveform ring inside the circle
    ctx.lineWidth = 2 * dpr;
    ctx.strokeStyle = to;
    ctx.beginPath();
    for (let i = 0; i <= 128; i++) {
      const s = wave ? (wave[(i * 4) % wave.length] - 128) / 128 : 0;
      const a = (i / 128) * Math.PI * 2;
      const r = R * 0.78 * pulse + s * R * 0.25;
      ctx[i ? "lineTo" : "moveTo"](c + Math.cos(a) * r, c + Math.sin(a) * r);
    }
    ctx.stroke();

    // glowing core that follows the bass
    const core = ctx.createRadialGradient(c, c, 0, c, c, R * 0.6 * pulse);
    core.addColorStop(0, from);
    core.addColorStop(1, "transparent");
    ctx.globalAlpha = 0.25 + bass * 0.6;
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(c, c, R * 0.6 * pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
});
