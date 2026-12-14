import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';
import { gsap } from '../../lib/gsap';
import { createNoiseTexture } from '../../lib/inkBleed/noiseTexture';
import { createProgram, type Program } from '../../lib/inkBleed/program';
import { FULLSCREEN_VERT, INK_OVERLAY_FRAG } from '../../lib/inkBleed/shaders';

export interface InkBleedHandle {
  trigger: (origin: { x: number; y: number }, targetTheme: 'daylight' | 'midnight', onSwapTheme: () => void) => void;
}

const SPREAD = { growth: 0.72, cleanupFrom: 0.45, cleanupReach: 0.42, cleanupPow: 2 };
const DURATION = 1.15;

export const InkBleedOverlay = forwardRef<InkBleedHandle>(function InkBleedOverlay(_, ref) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glStateRef = useRef<{
    gl: WebGL2RenderingContext;
    program: Program;
    vao: WebGLVertexArrayObject;
    noise: WebGLTexture;
  } | null>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
      powerPreference: 'high-performance',
    });
    if (!gl) return;

    try {
      const program = createProgram(gl, FULLSCREEN_VERT, INK_OVERLAY_FRAG);
      const vao = gl.createVertexArray();
      if (!vao) return;
      const noise = createNoiseTexture(gl);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      glStateRef.current = { gl, program, vao, noise };
    } catch {
      glStateRef.current = null;
    }

    return () => {
      tweenRef.current?.kill();
      const s = glStateRef.current;
      if (s) {
        s.gl.deleteTexture(s.noise);
        s.gl.deleteVertexArray(s.vao);
        s.gl.deleteProgram(s.program.program);
      }
      glStateRef.current = null;
    };
  }, []);

  useImperativeHandle(ref, () => ({
    trigger(origin, targetTheme, onSwapTheme) {
      const canvas = canvasRef.current;
      const ctx = glStateRef.current;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!canvas || !ctx || reduced) {
        onSwapTheme();
        return;
      }

      tweenRef.current?.kill();
      gsap.killTweensOf(canvas);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const vw = document.documentElement.clientWidth;
      const vh = document.documentElement.clientHeight;
      canvas.width = Math.max(1, Math.round(vw * dpr));
      canvas.height = Math.max(1, Math.round(vh * dpr));

      const maxDist =
        Math.max(
          Math.hypot(origin.x, origin.y),
          Math.hypot(vw - origin.x, origin.y),
          Math.hypot(origin.x, vh - origin.y),
          Math.hypot(vw - origin.x, vh - origin.y)
        ) + 8;

      const seed = {
        x: Math.random() * 64 - 32,
        y: Math.random() * 64 - 32,
        angle: Math.random() * Math.PI * 2,
      };

      const inkColor: [number, number, number] =
        targetTheme === 'midnight' ? [0.027, 0.039, 0.075] : [0.98, 0.973, 0.949];
      const rimColor: [number, number, number] =
        targetTheme === 'midnight' ? [0.43, 0.16, 0.85] : [0.92, 0.88, 0.78];

      const anim = { progress: 0 };
      let swapped = false;

      gsap.set(canvas, { opacity: 1, display: 'block' });

      const drawFrame = (progress: number, timeSec: number) => {
        const { gl, program, vao, noise } = ctx;
        const linear = Math.min(1, timeSec / DURATION);
        const ramp = Math.max(0, (linear - SPREAD.cleanupFrom) / (1 - SPREAD.cleanupFrom));
        const cleanup =
          ramp ** SPREAD.cleanupPow * maxDist * SPREAD.cleanupReach +
          Math.max(0, (linear - 0.96) / 0.04) * maxDist;

        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(program.program);
        gl.bindVertexArray(vao);

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, noise);
        gl.uniform1i(program.uniform('uNoise'), 0);

        gl.uniform1f(program.uniform('uCanvasScale'), dpr);
        gl.uniform2f(program.uniform('uRes'), canvas.width, canvas.height);
        gl.uniform2f(program.uniform('uCenter'), origin.x, origin.y);
        gl.uniform1f(program.uniform('uRadius'), progress * maxDist * SPREAD.growth);
        gl.uniform1f(program.uniform('uCleanup'), cleanup);
        gl.uniform1f(program.uniform('uTime'), timeSec);
        gl.uniform1f(program.uniform('uRef'), Math.max(vw, vh));
        gl.uniform2f(program.uniform('uSeed'), seed.x, seed.y);

        const c = Math.cos(seed.angle);
        const s = Math.sin(seed.angle);
        gl.uniformMatrix2fv(program.uniform('uSeedRot'), false, [c, s, -s, c]);

        gl.uniform1f(program.uniform('uTendril'), 1.15);
        gl.uniform1f(program.uniform('uNoiseScale'), 1.0);
        gl.uniform1f(program.uniform('uSoftness'), 1.6);
        gl.uniform1f(program.uniform('uDrift'), 1.0);
        gl.uniform3fv(program.uniform('uInkColor'), inkColor);
        gl.uniform3fv(program.uniform('uRimColor'), rimColor);

        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };

      drawFrame(0.02, 0.02);

      tweenRef.current = gsap.to(anim, {
        progress: 1,
        duration: DURATION,
        ease: 'power3.out',
        onUpdate: () => {
          const t = tweenRef.current?.time() ?? 0;
          drawFrame(anim.progress, t);
          // Flip live DOM underneath once the ink tendrils cover most of the screen
          if (!swapped && anim.progress >= 0.72) {
            swapped = true;
            onSwapTheme();
          }
        },
        onComplete: () => {
          if (!swapped) {
            swapped = true;
            onSwapTheme();
          }
          gsap.to(canvas, {
            opacity: 0,
            duration: 0.22,
            ease: 'power1.out',
            onComplete: () => {
              gsap.set(canvas, { display: 'none' });
            },
          });
        },
      });
    },
  }));

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen z-[95] pointer-events-none hidden"
    />
  );
});
