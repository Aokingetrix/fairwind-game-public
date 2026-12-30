import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { V13BgmTrack, V13SeId } from "../src/audio/v13Audio";

const settingsKey = "fairwind-playtest:v13-audio:v1";
const bgmTracks = [
  "daily",
  "exam",
  "climax",
] as const satisfies readonly V13BgmTrack[];
const frequenciesByEffect = {
  cardSelect: [783.9909],
  confirm: [880, 1174.6591],
  cardDeselect: [587.3295, 440],
  cutin: [698.4565],
  rouletteTick: [1570],
  statusUp: [523.2511],
  statusDown: [329.6276, 261.6256],
  testGood: [523.2511, 261.6256],
  testNormal: [391.9954, 440],
  testBad: [311.127, 293.6648, 130.8128],
} satisfies Record<V13SeId, number[]>;

function mockAudioParam() {
  return {
    value: 0,
    setTargetAtTime: vi.fn(),
    setValueAtTime: vi.fn(),
    linearRampToValueAtTime: vi.fn(),
    exponentialRampToValueAtTime: vi.fn(),
  };
}

function mockAudioNode() {
  return { connect: vi.fn(), disconnect: vi.fn() };
}

function mockSource() {
  return { ...mockAudioNode(), start: vi.fn(), stop: vi.fn() };
}

const createOscillator = vi.fn(() => ({
  ...mockSource(),
  frequency: mockAudioParam(),
}));
const createBufferSource = vi.fn(mockSource);
const createGain = vi.fn(() => ({
  ...mockAudioNode(),
  gain: mockAudioParam(),
}));

class MockAudioContext {
  static instances: MockAudioContext[] = [];

  state = "suspended";
  timeOffset = Date.now();
  sampleRate = 64;
  destination = mockAudioNode();
  createGain = createGain;
  createOscillator = createOscillator;
  createBufferSource = createBufferSource;

  constructor() {
    MockAudioContext.instances.push(this);
  }

  get currentTime() {
    return (Date.now() - this.timeOffset) / 1000;
  }

  async resume() {
    this.state = "running";
  }

  createBiquadFilter() {
    return {
      ...mockAudioNode(),
      frequency: mockAudioParam(),
      Q: mockAudioParam(),
    };
  }

  createDynamicsCompressor() {
    return {
      ...mockAudioNode(),
      threshold: mockAudioParam(),
      knee: mockAudioParam(),
      ratio: mockAudioParam(),
      attack: mockAudioParam(),
      release: mockAudioParam(),
    };
  }

  createBuffer() {
    return { getChannelData: () => new Float32Array(this.sampleRate) };
  }
}

function installWindow(AudioContext?: typeof MockAudioContext) {
  const storage = new Map<string, string>();
  const localStorage = {
    getItem: vi.fn((key: string) => storage.get(key) ?? null),
    setItem: vi.fn((key: string, value: string) => storage.set(key, value)),
  };
  vi.stubGlobal("window", { AudioContext, localStorage });
  return localStorage;
}

async function loadAudio() {
  return (await import("../src/audio/v13Audio")).v13Audio;
}

function oscillatorFrequencies() {
  return createOscillator.mock.results.flatMap(({ value }) =>
    value.frequency.setValueAtTime.mock.calls.map(([frequency]: [number]) =>
      Number(frequency.toFixed(4)),
    ),
  );
}

describe("v13 audio", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
    vi.useFakeTimers();
    MockAudioContext.instances = [];
  });

  afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it.each(["Node", "browser without AudioContext"])(
    "accepts every cue in %s",
    async (environment) => {
      if (environment === "Node") vi.stubGlobal("window", undefined);
      else installWindow();
      const audio = await loadAudio();
      expect(audio.getSettings()).toEqual({ volume: 0.72, muted: true });
      for (const track of bgmTracks) {
        audio.setBgm(track);
        await expect(audio.unlock()).resolves.toBeUndefined();
      }
      for (const id of Object.keys(frequenciesByEffect) as V13SeId[]) {
        expect(() => audio.playSe(id)).not.toThrow();
      }
      audio.setVolume(0.5);
      audio.setMuted(true);
      audio.stopBgm();
      expect(createOscillator).not.toHaveBeenCalled();
    },
  );

  it("starts the requested loop after unlock and switches between all three tracks", async () => {
    installWindow(MockAudioContext);
    const audio = await loadAudio();
    audio.setBgm("daily");
    expect(MockAudioContext.instances).toHaveLength(0);
    await audio.unlock();
    expect(MockAudioContext.instances).toHaveLength(1);
    expect(MockAudioContext.instances[0].state).toBe("running");
    audio.setMuted(false);

    for (const [track, note, bpm] of [
      ["daily", 174.6141, 104],
      ["exam", 1680, 112],
      ["climax", 195.9977, 118],
    ] as const) {
      audio.stopBgm();
      createOscillator.mockClear();
      createBufferSource.mockClear();
      const start = MockAudioContext.instances[0].currentTime;
      audio.setBgm(track);
      expect(createOscillator).toHaveBeenCalled();
      const scheduledCount = createOscillator.mock.calls.length;
      audio.setBgm(track);
      expect(createOscillator).toHaveBeenCalledTimes(scheduledCount);
      vi.advanceTimersByTime(400);
      expect(oscillatorFrequencies()).toContain(note);
      const startTimes = [
        ...createOscillator.mock.results,
        ...createBufferSource.mock.results,
      ].flatMap(({ value }) =>
        value.start.mock.calls.map(([time]: [number]) => time),
      );
      // The first offbeat in each arrangement is step 2.
      expect(
        startTimes.some(
          (time) => Math.abs(time - (start + 0.05 + 60 / bpm / 2)) < 1e-9,
        ),
      ).toBe(true);
    }

    audio.setBgm(null);
    createOscillator.mockClear();
    vi.advanceTimersByTime(1000);
    expect(createOscillator).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("schedules both confirm notes synchronously before resume resolves", async () => {
    class SlowAudioContext extends MockAudioContext {
      resume = vi.fn(() => new Promise<void>(() => {}));
    }

    installWindow(SlowAudioContext);
    const audio = await loadAudio();
    audio.setMuted(false);
    audio.playSe("confirm");

    const context = MockAudioContext.instances[0] as SlowAudioContext;
    expect(context.resume).toHaveBeenCalledTimes(1);
    expect(context.state).toBe("suspended");
    expect(
      createOscillator.mock.results.map(
        ({ value }) => value.start.mock.calls[0][0],
      ),
    ).toEqual([
      context.currentTime,
      context.currentTime,
      context.currentTime + 0.045,
      context.currentTime + 0.045,
    ]);
    expect(
      createGain.mock.results[2].value.gain.linearRampToValueAtTime,
    ).toHaveBeenCalledWith(0.18, context.currentTime + 0.002);
  });

  it("plays the approved keys and ignores skipped effects", async () => {
    installWindow(MockAudioContext);
    const audio = await loadAudio();
    audio.setMuted(false);
    await audio.unlock();

    for (const [id, expected] of Object.entries(frequenciesByEffect)) {
      createOscillator.mockClear();
      audio.playSe(id as V13SeId);
      expect(oscillatorFrequencies(), id).toEqual(
        expect.arrayContaining(expected),
      );
    }

    createOscillator.mockClear();
    createBufferSource.mockClear();
    for (const id of [
      "SE-02",
      "SE-05",
      "SE-07",
      "SE-10",
      "SE-12",
      "textBlip",
      "rouletteLand",
      "rankUp",
      "eventComplete",
    ]) {
      audio.playSe(id as V13SeId);
    }
    expect(createOscillator).not.toHaveBeenCalled();
    expect(createBufferSource).not.toHaveBeenCalled();
  });

  it("updates master gain, notifies subscribers, and restores saved settings", async () => {
    const storage = installWindow(MockAudioContext);
    const audio = await loadAudio();
    expect(audio.getSettings()).toEqual({ volume: 0.72, muted: true });
    await audio.unlock();

    const master = createGain.mock.results[0].value.gain;
    expect(master.value).toBe(0);
    audio.playSe("confirm");
    expect(createOscillator).not.toHaveBeenCalled();
    audio.setMuted(false);
    expect(master.setTargetAtTime).toHaveBeenLastCalledWith(0.72, 0, 0.025);
    const listener = vi.fn();
    const unsubscribe = audio.subscribe(listener);
    audio.setVolume(2);
    expect(audio.getSettings().volume).toBe(1);
    audio.setVolume(0.4);
    audio.setMuted(true);
    expect(master.setTargetAtTime).toHaveBeenLastCalledWith(0, 0, 0.025);
    expect(storage.setItem).toHaveBeenLastCalledWith(
      settingsKey,
      '{"volume":0.4,"muted":true}',
    );
    expect(listener).toHaveBeenCalledTimes(3);
    audio.playSe("cardSelect");
    expect(createOscillator).not.toHaveBeenCalled();

    vi.resetModules();
    const restoredAudio = await loadAudio();
    expect(restoredAudio.getSettings()).toEqual({ volume: 0.4, muted: true });
    unsubscribe();
    audio.setMuted(false);
    expect(listener).toHaveBeenCalledTimes(3);
    expect(master.setTargetAtTime).toHaveBeenLastCalledWith(0.4, 0, 0.025);
  });

  it("keeps in-memory controls usable when localStorage is blocked", async () => {
    vi.stubGlobal("window", {
      get localStorage() {
        throw new Error("Storage disabled");
      },
    });
    const audio = await loadAudio();
    expect(audio.getSettings()).toEqual({ volume: 0.72, muted: true });
    audio.setMuted(true);
    audio.setVolume(-1);
    expect(audio.getSettings()).toEqual({ volume: 0, muted: true });
  });
});
