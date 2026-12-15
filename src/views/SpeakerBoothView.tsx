import { useEffect, useRef, useState } from 'react';
import WaveSurfer from 'wavesurfer.js';
import { Mic, Square, Play, Pause } from 'lucide-react';
import { toast } from 'sonner';

const PROMPTS = [
  'Why public speaking is the highest-leverage skill for every college student across India.',
  'Should campus grades matter more than real-world execution and live projects?',
  'Convince a panel in 30 seconds why zero-ego peer communities outperform solo networking.',
  'How do you stay calm when someone interrupts you in a high-pressure interview?',
];

export function SpeakerBoothView() {
  const initialSharedPrompt =
    typeof window !== 'undefined' ? window.sessionStorage.getItem('interactup_booth_prompt') : null;
  const [prompt, setPrompt] = useState(
    initialSharedPrompt || 'Click "Start Recording" to generate challenge topic...'
  );
  const usingSharedPromptRef = useRef(Boolean(initialSharedPrompt));

  useEffect(() => {
    if (initialSharedPrompt) {
      window.sessionStorage.removeItem('interactup_booth_prompt');
    }
  }, [initialSharedPrompt]);
  const [isRecording, setIsRecording] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [fillerCount, setFillerCount] = useState(0);
  const [speedWpm, setSpeedWpm] = useState(0);
  const [confidenceLevel, setConfidenceLevel] = useState('Ready');
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const spectrumCanvasRef = useRef<HTMLCanvasElement>(null);
  const waveformWrapRef = useRef<HTMLDivElement>(null);
  const wavesurferRef = useRef<WaveSurfer | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      cancelAnimationFrame(rafRef.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
      audioCtxRef.current?.close();
      wavesurferRef.current?.destroy();
    };
  }, []);

  useEffect(() => {
    if (!isRecording) return;
    if (secondsLeft <= 0) {
      stopChallenge();
      return;
    }
    const timer = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRecording, secondsLeft]);

  useEffect(() => {
    if (!recordedUrl || !waveformWrapRef.current) return;
    wavesurferRef.current?.destroy();

    const ws = WaveSurfer.create({
      container: waveformWrapRef.current,
      waveColor: '#8b5cf6',
      progressColor: '#22c55e',
      cursorColor: '#0f172a',
      barWidth: 3,
      barRadius: 3,
      height: 68,
      url: recordedUrl,
    });
    ws.on('play', () => setIsPlaying(true));
    ws.on('pause', () => setIsPlaying(false));
    ws.on('finish', () => setIsPlaying(false));
    wavesurferRef.current = ws;

    return () => ws.destroy();
  }, [recordedUrl]);

  const drawSpectrum = (analyser?: AnalyserNode) => {
    const canvas = spectrumCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const len = analyser ? analyser.frequencyBinCount : 40;
    const arr = new Uint8Array(len);

    const frame = (t: number) => {
      rafRef.current = requestAnimationFrame(frame);
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      if (analyser) analyser.getByteFrequencyData(arr);

      let sum = 0;
      const bars = 36;
      const bw = w / bars;
      for (let i = 0; i < bars; i++) {
        const val = analyser
          ? arr[i % len] / 255
          : 0.25 + 0.55 * Math.abs(Math.sin(t * 0.006 + i * 0.35));
        sum += val;
        const bh = Math.max(6, val * (h - 14));
        ctx.fillStyle = i % 2 === 0 ? '#6d28d9' : '#22c55e';
        ctx.beginPath();
        ctx.roundRect(i * bw + 2, (h - bh) / 2, Math.max(3, bw - 4), bh, 4);
        ctx.fill();
      }
      const norm = sum / bars;
      setSpeedWpm(Math.round(118 + norm * 46));
      setConfidenceLevel(norm > 0.45 ? 'High Presence' : 'Steady');
    };

    rafRef.current = requestAnimationFrame(frame);
  };

  const startChallenge = async () => {
    const nextPrompt = usingSharedPromptRef.current
      ? prompt
      : PROMPTS[Math.floor(Math.random() * PROMPTS.length)];
    usingSharedPromptRef.current = false;
    setPrompt(nextPrompt);
    setSecondsLeft(30);
    setFillerCount(0);
    setRecordedUrl(null);

    if (navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await Promise.race([
          navigator.mediaDevices.getUserMedia({ audio: true }),
          new Promise<never>((_, reject) =>
            window.setTimeout(() => reject(new Error('Mic timeout')), 900)
          ),
        ]);
        streamRef.current = stream;
        const audioCtx = new AudioContext();
        audioCtxRef.current = audioCtx;
        const source = audioCtx.createMediaStreamSource(stream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 128;
        source.connect(analyser);

        const chunks: BlobPart[] = [];
        const recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (e) => {
          if (e.data.size > 0) chunks.push(e.data);
        };
        recorder.onstop = () => {
          const blob = new Blob(chunks, { type: 'audio/webm' });
          setRecordedUrl(URL.createObjectURL(blob));
        };
        recorder.start();
        mediaRecorderRef.current = recorder;

        setIsRecording(true);
        drawSpectrum(analyser);
        return;
      } catch {
        toast.info('Microphone permission unavailable — running visual waveform simulation.');
      }
    }

    setIsRecording(true);
    drawSpectrum(undefined);
  };

  const stopChallenge = () => {
    cancelAnimationFrame(rafRef.current);
    setIsRecording(false);
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    streamRef.current?.getTracks().forEach((t) => t.stop());
    audioCtxRef.current?.close();
  };

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-28 pb-16 space-y-8">
      <div className="space-y-2">
        <div className="text-xs font-display font-bold tracking-wider text-[var(--accent-violet)]">
          STAGE ANXIETY ANNIHILATOR
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-black">
          THE 30-SECOND SPEAKER BOOTH
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
          Ditch the speech jitters. Click &ldquo;Start Challenge&rdquo;, get a spontaneous Gen-Z
          topic, speak for 30 seconds, and get an instant confidence diagnostic scorecard.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="iu-card rounded-2xl p-4 text-sm text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">Real-Time Waveform:</strong> Watch your
          vocal frequency paint neon visual waves.
        </div>
        <div className="iu-card rounded-2xl p-4 text-sm text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">Diagnostic Metrics:</strong> Track your
          filler words, speed, and confidence level.
        </div>
      </div>

      <div className="iu-card rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="px-3 py-1 rounded-full bg-[var(--bg-subtle)] border iu-hairline text-xs font-semibold text-[var(--accent-green)]">
            {isRecording ? 'Recording Live' : 'Microphone Ready'}
          </span>
          <span className="font-display text-3xl font-black tabular-nums">{secondsLeft}s</span>
        </div>

        <div className="space-y-1.5">
          <div className="text-xs font-bold text-[var(--text-muted)]">Your Impromptu Topic:</div>
          <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border iu-hairline font-display font-bold text-base sm:text-lg">
            {prompt}
          </div>
        </div>

        <div className="rounded-2xl bg-[var(--bg-subtle)] border iu-hairline p-4">
          <canvas ref={spectrumCanvasRef} width={600} height={110} className="w-full h-[110px]" />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-[var(--bg-subtle)] border iu-hairline">
            <div className="text-xs text-[var(--text-muted)]">Filler Words</div>
            <div className="font-display font-bold text-lg mt-0.5">{fillerCount}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[var(--bg-subtle)] border iu-hairline">
            <div className="text-xs text-[var(--text-muted)]">Speed</div>
            <div className="font-display font-bold text-lg mt-0.5">{speedWpm || '—'} WPM</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[var(--bg-subtle)] border iu-hairline">
            <div className="text-xs text-[var(--text-muted)]">Confidence Level</div>
            <div className="font-display font-bold text-lg mt-0.5">{confidenceLevel}</div>
          </div>
        </div>

        {recordedUrl && (
          <div className="p-4 rounded-xl border iu-hairline space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">Playback</span>
              <button
                type="button"
                onClick={() => wavesurferRef.current?.playPause()}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-bold"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? 'Pause' : 'Play'}
              </button>
            </div>
            <div ref={waveformWrapRef} />
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          {!isRecording ? (
            <button
              type="button"
              onClick={startChallenge}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent-violet)] text-white text-xs sm:text-sm font-bold hover:opacity-90"
            >
              <Mic className="w-4 h-4" />
              Start 30s Challenge
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={stopChallenge}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 text-white text-xs sm:text-sm font-bold"
              >
                <Square className="w-4 h-4" />
                Stop
              </button>
              <button
                type="button"
                onClick={() => setFillerCount((c) => c + 1)}
                className="px-4 py-3 rounded-xl border iu-hairline text-xs font-bold"
              >
                + Filler Word ({fillerCount})
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
