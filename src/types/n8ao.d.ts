declare module 'n8ao' {
  import type * as THREE from 'three';
  import type { Pass } from 'three/examples/jsm/postprocessing/Pass.js';

  export interface N8AOConfiguration {
    aoSamples: number;
    denoiseSamples: number;
    denoiseRadius: number;
    aoRadius: number;
    distanceFalloff: number;
    intensity: number;
    color?: THREE.Color;
    halfRes?: boolean;
    depthAwareUpsampling?: boolean;
    screenSpaceRadius?: boolean;
    renderMode?: number;
  }

  export class N8AOPass extends Pass {
    configuration: N8AOConfiguration;
    constructor(
      scene: THREE.Scene,
      camera: THREE.Camera,
      width?: number,
      height?: number
    );
  }
}
