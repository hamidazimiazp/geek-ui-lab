# Audio Visualizer

> موزیکی که می‌شه دیدش

**Live demo:** [open on CodePen](https://codepen.io/thegeekwithme/pen/bNWyePP)

A circular visualizer that turns any sound (a built-in beat, your own song or the microphone) into bars around a ring, with a waveform and a core that pulses with the bass.

## How it works

1. One `AudioContext` and one `AnalyserNode`. Any sound connected to the analyser gets measured: the built-in beat (oscillators and noise), an `<audio>` element through `createMediaElementSource`, or the microphone through `getUserMedia` + `createMediaStreamSource`.
2. `getByteFrequencyData` runs an FFT and returns one number (0-255) per frequency band: low bands = bass, high bands = treble.
3. Each band becomes one bar around a ring: `angle` from the bar index, length from the value. Bass sits at the top and the ring is mirrored left/right.
4. `getByteTimeDomainData` returns the raw wave (128 = silence); it draws the wobbly line inside the ring.
5. The average of the lowest bands is the bass level; it scales the whole ring and lights the core, so it pulses on every kick.
6. The microphone is connected to the analyser but its speaker gain is 0: measured, never played back.

## Key techniques

- `Web Audio API`
- `AnalyserNode`
- `FFT getByteFrequencyData`
- `getByteTimeDomainData`
- `canvas 2D`
- `getUserMedia`

## Use it when

- A music player, podcast or voice-recording UI that should feel alive
- Teaching that sound is just numbers: frequencies and samples from an AnalyserNode

## Customize

- Number of bars: BARS in script.js
- Detail: FFT (analyser size, a power of two)
- Colors (hex): --viz-from (bass) and --viz-to (treble) on .viz
- Your sound: connect any AudioNode (audio element, mic, oscillator) to the analyser

## Accessibility

- The canvas has role=img and an aria-label; a live status line says what is playing
- Play beat and Microphone are real buttons with aria-pressed; the song picker is a labeled file input; all have a visible focus ring
- prefers-reduced-motion: the center no longer pulses and the analyser smooths more, so bars move gently
- The microphone is only measured, never played back, so there is no feedback loop

## Browser support

Widely available (Web Audio API, canvas 2D); the microphone needs HTTPS and permission

## Files

`index.html`, `style.css`, `script.js`. Open `index.html` in a browser, no build step.

Copy the markup inside `<main class="stage">`, the CSS under `/* Component */` and `script.js`. Browsers only start audio after a click, so keep a button that calls `setup()`.
