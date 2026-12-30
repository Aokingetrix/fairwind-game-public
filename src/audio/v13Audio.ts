export type V13BgmTrack = "daily" | "exam" | "climax" | null;
export type V13SeId =
  | "cardSelect"
  | "confirm"
  | "cardDeselect"
  | "cutin"
  | "rouletteTick"
  | "statusUp"
  | "statusDown"
  | "testGood"
  | "testNormal"
  | "testBad";

type AudioSettings = Readonly<{ volume: number; muted: boolean }>;
const settingsKey = "fairwind-playtest:v13-audio:v1";
const defaultSettings = { volume: 0.72, muted: true };

function clampVolume(volume: number) {
  return Math.max(0, Math.min(1, volume));
}

function readSettings(): AudioSettings {
  try {
    const saved = JSON.parse(
      window.localStorage.getItem(settingsKey) ?? "null",
    );
    return {
      volume: Number.isFinite(saved?.volume)
        ? clampVolume(saved.volume)
        : defaultSettings.volume,
      muted:
        typeof saved?.muted === "boolean" ? saved.muted : defaultSettings.muted,
    };
  } catch {
    return defaultSettings;
  }
}

function midiToFreq(midi: number) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function createAudioGraph(ctx: AudioContext, settings: AudioSettings) {
  const warmthFilter = ctx.createBiquadFilter();
  warmthFilter.type = "lowpass";
  warmthFilter.frequency.value = 9200;
  warmthFilter.Q.value = 0.5;

  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.value = -14;
  compressor.knee.value = 18;
  compressor.ratio.value = 3.5;
  compressor.attack.value = 0.003;
  compressor.release.value = 0.18;

  const masterGain = ctx.createGain();
  masterGain.gain.value = settings.muted ? 0 : settings.volume;

  const seBus = ctx.createGain();
  seBus.gain.value = 0.92;
  seBus.connect(warmthFilter);
  warmthFilter.connect(compressor);
  compressor.connect(masterGain);
  masterGain.connect(ctx.destination);

  const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const noise = noiseBuffer.getChannelData(0);
  for (let i = 0; i < noise.length; i++) {
    noise[i] = Math.random() * 2 - 1;
  }

  // Instrument envelopes and arrangements from the approved sound demo.
  function playRhodes(
    dest: AudioNode,
    freq: number,
    time: number,
    dur: number,
    vol = 0.14,
  ) {
    const g = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(Math.min(3600, freq * 5.2), time);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(700, freq * 2.1),
      time + dur,
    );

    const osc1 = ctx.createOscillator();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, time);

    const osc2 = ctx.createOscillator();
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, time);

    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.22, time);
    g2.gain.exponentialRampToValueAtTime(0.015, time + Math.min(0.24, dur));

    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(
      vol,
      time + (dest === seBus ? 0.002 : 0.016),
    );
    g.gain.exponentialRampToValueAtTime(vol * 0.42, time + dur * 0.45);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    filter.connect(g);
    g.connect(dest);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + dur + 0.03);
    osc2.stop(time + dur + 0.03);
  }

  function playMarimba(
    dest: AudioNode,
    freq: number,
    time: number,
    dur = 0.24,
    vol = 0.16,
  ) {
    const g = ctx.createGain();
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, time);

    // Woody 4th harmonic mallet click
    const overtone = ctx.createOscillator();
    overtone.type = "sine";
    overtone.frequency.setValueAtTime(freq * 4, time);
    const og = ctx.createGain();
    og.gain.setValueAtTime(vol * 0.34, time);
    og.gain.exponentialRampToValueAtTime(0.0001, time + 0.026);

    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(
      vol,
      time + (dest === seBus ? 0.002 : 0.006),
    );
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    osc.connect(g);
    overtone.connect(og);
    og.connect(dest);
    g.connect(dest);

    osc.start(time);
    overtone.start(time);
    osc.stop(time + dur + 0.02);
    overtone.stop(time + 0.04);
  }

  function playBell(
    dest: AudioNode,
    freq: number,
    time: number,
    dur = 0.55,
    vol = 0.14,
  ) {
    const g = ctx.createGain();
    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    o1.type = "sine";
    o2.type = "triangle";
    o1.frequency.setValueAtTime(freq, time);
    o2.frequency.setValueAtTime(freq * 3, time);

    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.18, time);
    g2.gain.exponentialRampToValueAtTime(0.001, time + dur * 0.55);

    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    o1.connect(g);
    o2.connect(g2);
    g2.connect(g);
    g.connect(dest);

    o1.start(time);
    o2.start(time);
    o1.stop(time + dur + 0.03);
    o2.stop(time + dur + 0.03);
  }

  function playSoftBass(
    dest: AudioNode,
    freq: number,
    time: number,
    dur = 0.45,
    vol = 0.18,
  ) {
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(420, time);

    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, time);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    osc.connect(filter);
    filter.connect(g);
    g.connect(dest);

    osc.start(time);
    osc.stop(time + dur + 0.03);
  }

  function playWarmPad(
    dest: AudioNode,
    freqs: number[],
    time: number,
    dur: number,
    vol = 0.055,
  ) {
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1050, time);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vol, time + Math.min(0.28, dur * 0.3));
    g.gain.setValueAtTime(vol * 0.85, time + dur * 0.65);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    filter.connect(g);
    g.connect(dest);

    freqs.forEach((f) => {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.setValueAtTime(f, time);
      o.connect(filter);
      o.start(time);
      o.stop(time + dur + 0.04);
    });
  }

  function playBrushTick(
    dest: AudioNode,
    time: number,
    freq = 5200,
    dur = 0.032,
    vol = 0.035,
  ) {
    if (!noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(freq, time);
    bp.Q.setValueAtTime(2.6, time);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    src.connect(bp);
    bp.connect(g);
    g.connect(dest);

    src.start(time);
    src.stop(time + dur + 0.01);
  }

  function playClockTick(
    dest: AudioNode,
    time: number,
    high = true,
    vol = 0.055,
  ) {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(high ? 1680 : 1280, time);
    osc.frequency.exponentialRampToValueAtTime(high ? 920 : 720, time + 0.018);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.022);

    osc.connect(g);
    g.connect(dest);
    osc.start(time);
    osc.stop(time + 0.028);
  }
  const patterns = {
    daily: {
      bpm: 104,
      // Fmaj7, Dm7, Gm7, C9sus4, Am7, Dm7, Bbmaj7, C9
      chords: [
        [53, 57, 60, 64],
        [50, 53, 57, 60],
        [55, 58, 62, 65],
        [55, 58, 62, 64],
        [57, 60, 64, 67],
        [50, 53, 57, 60],
        [46, 50, 53, 57],
        [55, 58, 62, 64],
      ],
      bass: [41, 38, 43, 48, 45, 38, 46, 48],
      // 16th-note melody per bar (null = rest)
      // prettier-ignore
      melody: [
        [69, null, null, 72, null, null, 69, null, 67, null, 65, null, null, null, 64, null],
        [65, null, null, 69, null, null, 72, null, 74, null, null, 72, null, null, 69, null],
        [70, null, null, 69, null, null, 67, null, 65, null, 67, null, 69, null, null, null],
        [67, null, 69, null, 72, null, null, null, null, null, 72, null, 70, null, 69, null],
        [72, null, null, 76, null, null, 74, null, 72, null, 69, null, null, null, 67, null],
        [69, null, null, 72, null, null, 74, null, 77, null, null, 76, null, null, 74, null],
        [74, null, 72, null, 70, null, 69, null, 65, null, 69, null, 72, null, null, null],
        [70, null, 69, null, 67, null, 64, null, 67, null, null, null, null, null, null, null],
      ],
      scheduleStep(
        bgmBus: AudioNode,
        step: number,
        time: number,
        stepDur: number,
      ) {
        const bar = Math.floor(step / 16) % 8;
        const s = step % 16;
        const chord = this.chords[bar];
        const bassNote = this.bass[bar];

        // Gentle Rhodes chord comping
        if (s === 0 || s === 10) {
          const dur = s === 0 ? stepDur * 8.5 : stepDur * 5.2;
          chord.forEach((m, idx) => {
            playRhodes(bgmBus, midiToFreq(m), time + idx * 0.012, dur, 0.068);
          });
        }

        // Soft bass on 1 & 3.5
        if (s === 0) {
          playSoftBass(bgmBus, midiToFreq(bassNote), time, stepDur * 7.5, 0.15);
        } else if (s === 8) {
          playSoftBass(
            bgmBus,
            midiToFreq(bassNote + 7),
            time,
            stepDur * 4,
            0.1,
          );
        } else if (s === 12) {
          playSoftBass(bgmBus, midiToFreq(bassNote), time, stepDur * 3.5, 0.11);
        }

        // Light marimba melody
        const mel = this.melody[bar][s];
        if (mel) {
          playMarimba(bgmBus, midiToFreq(mel), time, stepDur * 3.1, 0.115);
        }

        // Subtle brush rhythm
        if (s % 4 === 2) {
          playBrushTick(bgmBus, time, 5400, 0.032, 0.022);
        } else if (s % 4 === 0) {
          playBrushTick(bgmBus, time, 3200, 0.02, 0.012);
        }
      },
    },

    exam: {
      bpm: 112,
      // Dm9, Bbmaj7, Gm7, A7sus4, Dm9, C/E, Fmaj7, Asus4->A7
      chords: [
        [50, 53, 57, 60, 64],
        [46, 50, 53, 57],
        [43, 46, 50, 53],
        [45, 50, 52, 55],
        [50, 53, 57, 60, 64],
        [52, 55, 60, 62],
        [53, 57, 60, 64],
        [45, 49, 52, 55],
      ],
      bass: [38, 46, 43, 45, 38, 40, 41, 45],
      arp: [0, 1, 2, 3, 2, 1, 3, 2],
      scheduleStep(
        bgmBus: AudioNode,
        step: number,
        time: number,
        stepDur: number,
      ) {
        const bar = Math.floor(step / 16) % 8;
        const s = step % 16;
        const chord = this.chords[bar];
        const bassNote = this.bass[bar];

        // Soft atmospheric pad on bar start
        if (s === 0) {
          playWarmPad(
            bgmBus,
            [midiToFreq(chord[0]), midiToFreq(chord[2])],
            time,
            stepDur * 15.2,
            0.048,
          );
        }

        // Steady gentle clock tick on 8th notes
        if (s % 2 === 0) {
          const isAccent = s % 4 === 0;
          playClockTick(bgmBus, time, isAccent, isAccent ? 0.045 : 0.024);
        }

        // Calm Rhodes arpeggio pulse on 8ths
        if (s % 2 === 0) {
          const arpIdx = this.arp[(s / 2) % 8] % chord.length;
          const midi = chord[arpIdx] + 12;
          playRhodes(bgmBus, midiToFreq(midi), time, stepDur * 2.8, 0.062);
        }

        // Strategy heartbeat bass
        if (s === 0 || s === 6 || s === 10) {
          playSoftBass(bgmBus, midiToFreq(bassNote), time, stepDur * 3.8, 0.14);
        }

        // Sparse thoughtful top bell note
        if (s === 4 || (bar % 2 === 1 && s === 12)) {
          const top = chord[chord.length - 1] + 12;
          playBell(bgmBus, midiToFreq(top), time, stepDur * 5.5, 0.055);
        }
      },
    },

    climax: {
      bpm: 118,
      // Gmaj7, D/F#, Em7, Bm7, Cmaj7, G/B, Am7, D9sus4
      chords: [
        [55, 59, 62, 66],
        [54, 57, 62, 64],
        [52, 55, 59, 62],
        [59, 62, 66, 69],
        [48, 52, 55, 59],
        [59, 62, 67, 69],
        [57, 60, 64, 67],
        [57, 60, 64, 66],
      ],
      bass: [43, 42, 40, 47, 48, 47, 45, 50],
      // prettier-ignore
      melody: [
        [71, null, 74, null, 78, null, 79, null, null, null, 78, null, 74, null, 71, null],
        [74, null, null, 76, null, null, 74, null, 73, null, 74, null, 69, null, null, null],
        [71, null, 74, null, 76, null, 79, null, null, null, 76, null, 74, null, 71, null],
        [74, null, 73, null, 71, null, 69, null, 71, null, null, null, null, null, 74, null],
        [76, null, null, 79, null, null, 81, null, 79, null, 76, null, 74, null, 71, null],
        [74, null, 76, null, 79, null, null, null, 78, null, 74, null, 71, null, null, null],
        [72, null, 71, null, 69, null, 71, null, 72, null, 74, null, 76, null, null, null],
        [74, null, 76, null, 78, null, 81, null, 79, null, null, null, null, null, null, null],
      ],
      scheduleStep(
        bgmBus: AudioNode,
        step: number,
        time: number,
        stepDur: number,
      ) {
        const bar = Math.floor(step / 16) % 8;
        const s = step % 16;
        const chord = this.chords[bar];
        const bassNote = this.bass[bar];

        // Uplifting warm pad
        if (s === 0) {
          playWarmPad(
            bgmBus,
            [midiToFreq(chord[0]), midiToFreq(chord[1]), midiToFreq(chord[2])],
            time,
            stepDur * 15,
            0.042,
          );
        }

        // Bright Rhodes bounce
        if (s === 0 || s === 6 || s === 12) {
          chord.forEach((m, i) => {
            playRhodes(
              bgmBus,
              midiToFreq(m),
              time + i * 0.01,
              stepDur * 4.5,
              0.064,
            );
          });
        }

        // Energetic bassline
        if (s === 0 || s === 6 || s === 8 || s === 14) {
          const n = s === 14 ? bassNote + 2 : bassNote;
          playSoftBass(bgmBus, midiToFreq(n), time, stepDur * 3.4, 0.145);
        }

        // Soaring bell + marimba melody
        const mel = this.melody[bar][s];
        if (mel) {
          playMarimba(bgmBus, midiToFreq(mel), time, stepDur * 3.2, 0.1);
          playBell(bgmBus, midiToFreq(mel), time, stepDur * 4.5, 0.068);
        }

        // Crisp summer shaker groove
        if (s % 2 === 0) {
          playBrushTick(
            bgmBus,
            time,
            s % 4 === 2 ? 6400 : 4400,
            0.028,
            s % 4 === 2 ? 0.032 : 0.015,
          );
        }
      },
    },
  };
  function playSe(seId: V13SeId) {
    const now = ctx.currentTime;
    switch (seId) {
      case "cardSelect": {
        // カード選択（コツッ・軽やかな木琴タッチ）
        playMarimba(seBus, midiToFreq(79), now, 0.095, 0.22); // G5
        playBrushTick(seBus, now, 2200, 0.015, 0.045);
        break;
      }
      case "confirm": {
        playMarimba(seBus, midiToFreq(81), now, 0.085, 0.18); // A5
        playMarimba(seBus, midiToFreq(86), now + 0.045, 0.12, 0.15); // D6
        break;
      }
      case "cardDeselect": {
        // 選択解除・戻る（コトン・柔らかい下降音）
        playMarimba(seBus, midiToFreq(74), now, 0.12, 0.16); // D5
        playMarimba(seBus, midiToFreq(69), now + 0.068, 0.18, 0.15); // A4
        break;
      }
      case "cutin": {
        // 週頭カットイン（シュワッ＋澄んだ和音）
        if (noiseBuffer) {
          const src = ctx.createBufferSource();
          src.buffer = noiseBuffer;
          const bp = ctx.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.setValueAtTime(520, now);
          bp.frequency.exponentialRampToValueAtTime(2900, now + 0.19);
          bp.Q.value = 1.6;
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.09, now + 0.06);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
          src.connect(bp);
          bp.connect(g);
          g.connect(seBus);
          src.start(now);
          src.stop(now + 0.24);
        }
        // Clear Fmaj9 chime
        [77, 81, 84, 91].forEach((m, i) => {
          playBell(seBus, midiToFreq(m), now + 0.08 + i * 0.028, 0.56, 0.11);
        });
        break;
      }
      case "rouletteTick": {
        // ルーレット回転ティック（カチッ）
        const tick = (t: number, pitchBoost: number) => {
          const osc = ctx.createOscillator();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(1450 + pitchBoost, t);
          osc.frequency.exponentialRampToValueAtTime(580, t + 0.024);
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.22, t + 0.002);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.028);
          osc.connect(g);
          g.connect(seBus);
          osc.start(t);
          osc.stop(t + 0.034);
          playBrushTick(seBus, t, 3400, 0.012, 0.055);
        };
        tick(now, 120);
        break;
      }
      case "statusUp": {
        // ステータス上昇（キラッ・上昇アルペジオ）
        [72, 76, 79, 84].forEach((m, i) => {
          playBell(seBus, midiToFreq(m), now + i * 0.055, 0.34, 0.14);
          playRhodes(seBus, midiToFreq(m), now + i * 0.055, 0.26, 0.09);
        });
        break;
      }
      case "statusDown": {
        // ステータス減少（トーン・柔らかい注意音）
        playRhodes(seBus, midiToFreq(64), now, 0.22, 0.17); // E4
        playRhodes(seBus, midiToFreq(60), now + 0.11, 0.34, 0.17); // C4
        break;
      }
      case "testGood": {
        // テスト結果（◎好調 / 〇乗り切った / ×赤信号）
        // ◎ 好調
        [72, 76, 79, 84, 88].forEach((m, i) => {
          playBell(seBus, midiToFreq(m), now + i * 0.06, 0.52, 0.14);
          playRhodes(seBus, midiToFreq(m - 12), now + i * 0.06, 0.48, 0.11);
        });
        break;
      }
      case "testNormal": {
        // 〇 乗り切った
        [67, 69, 72].forEach((m, i) => {
          playRhodes(seBus, midiToFreq(m), now + i * 0.1, 0.42, 0.16);
        });
        playBell(seBus, midiToFreq(79), now + 0.21, 0.45, 0.09);
        break;
      }
      case "testBad": {
        // × 赤信号（柔らかい下降ため息）
        [63, 62, 60].forEach((m, i) => {
          playRhodes(seBus, midiToFreq(m), now + i * 0.14, 0.38, 0.16);
        });
        playSoftBass(seBus, midiToFreq(48), now + 0.28, 0.46, 0.16);
        break;
      }
    }
  }
  return { ctx, warmthFilter, masterGain, patterns, playSe };
}

type AudioGraph = ReturnType<typeof createAudioGraph>;
let graph: AudioGraph | undefined;
let resuming: Promise<void> | undefined;
let settings = readSettings();
let requestedTrack: V13BgmTrack = null;
let playing:
  | {
      track: NonNullable<V13BgmTrack>;
      bus: GainNode;
      timer: ReturnType<typeof setInterval>;
    }
  | undefined;
const listeners = new Set<() => void>();

function updateSettings(next: AudioSettings) {
  if (next.volume === settings.volume && next.muted === settings.muted) return;
  settings = next;
  try {
    window.localStorage.setItem(settingsKey, JSON.stringify(settings));
  } catch {
    // Storage may be unavailable even while the game is playable.
  }
  if (graph) {
    const { ctx, masterGain } = graph;
    masterGain.gain.setTargetAtTime(
      settings.muted ? 0 : settings.volume,
      ctx.currentTime,
      0.025,
    );
  }
  listeners.forEach((listener) => listener());
}

function updateBgm() {
  if (playing?.track === requestedTrack) return;
  if (playing && graph) {
    const { bus, timer } = playing;
    clearInterval(timer);
    bus.gain.setTargetAtTime(0.0001, graph.ctx.currentTime, 0.04);
    setTimeout(() => bus.disconnect(), 320);
    playing = undefined;
  }
  if (!graph || graph.ctx.state !== "running" || !requestedTrack) return;

  const { ctx, warmthFilter, patterns } = graph;
  const pattern = patterns[requestedTrack];
  const bus = ctx.createGain();
  bus.connect(warmthFilter);
  bus.gain.setValueAtTime(0.001, ctx.currentTime);
  bus.gain.linearRampToValueAtTime(0.62, ctx.currentTime + 0.18);

  const stepDuration = 60 / pattern.bpm / 4;
  let step = 0;
  let nextNoteTime = ctx.currentTime + 0.05;
  function schedule() {
    if (ctx.state !== "running") return;
    // Skip beats missed while a background tab throttled the timer.
    if (nextNoteTime < ctx.currentTime) {
      const missed = Math.ceil((ctx.currentTime - nextNoteTime) / stepDuration);
      nextNoteTime += missed * stepDuration;
      step = (step + missed) % 128;
    }
    while (nextNoteTime < ctx.currentTime + 0.14) {
      pattern.scheduleStep(bus, step, nextNoteTime, stepDuration);
      nextNoteTime += stepDuration;
      step = (step + 1) % 128;
    }
  }
  schedule();
  playing = { track: requestedTrack, bus, timer: setInterval(schedule, 38) };
}

export const v13Audio = {
  async unlock() {
    if (typeof window === "undefined") return;
    try {
      if (!graph) {
        const AudioContext =
          window.AudioContext ??
          (
            window as Window & {
              webkitAudioContext?: typeof window.AudioContext;
            }
          ).webkitAudioContext;
        if (!AudioContext) return;
        graph = createAudioGraph(
          new AudioContext({ latencyHint: "interactive" }),
          settings,
        );
      }
      if (graph.ctx.state !== "running" && graph.ctx.state !== "closed") {
        resuming ??= graph.ctx
          .resume()
          .catch(() => {})
          .finally(() => {
            resuming = undefined;
          });
        await resuming;
      }
      updateBgm();
    } catch {
      // Audio is optional when the browser cannot initialize or resume it.
    }
  },
  playSe(id: V13SeId) {
    if (settings.muted || settings.volume === 0) return;
    if (graph?.ctx.state !== "running") void v13Audio.unlock();
    // A suspended context keeps its clock paused. Queue the sound on that
    // clock during the gesture so it can start as soon as rendering resumes.
    if (graph && graph.ctx.state !== "closed") graph.playSe(id);
  },
  setBgm(track: V13BgmTrack) {
    requestedTrack = track;
    updateBgm();
  },
  stopBgm() {
    requestedTrack = null;
    updateBgm();
  },
  setVolume(volume: number) {
    if (Number.isFinite(volume))
      updateSettings({ ...settings, volume: clampVolume(volume) });
  },
  setMuted(muted: boolean) {
    updateSettings({ ...settings, muted });
  },
  getSettings() {
    return settings;
  },
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};
