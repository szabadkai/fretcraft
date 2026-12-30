/**
 * YIN-inspired autocorrelation pitch detector for real-time microphone guitar tuning.
 * Accurately tracks standard guitar strings (E2 = 82.41 Hz up to ~700 Hz)
 * with parabolic interpolation for smooth sub-cent needle accuracy.
 */
export function detectPitchHz(buffer: Float32Array, sampleRate: number): { frequency: number; clarity: number } | null {
  const n = buffer.length;
  let rms = 0;
  for (let i = 0; i < n; i++) {
    rms += buffer[i] * buffer[i];
  }
  rms = Math.sqrt(rms / n);
  // Noise gate: ignore quiet room hiss
  if (rms < 0.012) return null;

  const half = Math.floor(n / 2);
  const minLag = Math.floor(sampleRate / 900); // ~900 Hz upper bound
  const maxLag = Math.min(half - 1, Math.floor(sampleRate / 65)); // ~65 Hz lower bound (covers Eb2 = 77.8 Hz!)

  // Step 1: YIN difference function d(tau)
  const diff = new Float32Array(maxLag + 1);
  for (let tau = 1; tau <= maxLag; tau++) {
    let sum = 0;
    for (let i = 0; i < half; i++) {
      const delta = buffer[i] - buffer[i + tau];
      sum += delta * delta;
    }
    diff[tau] = sum;
  }

  // Step 2: Cumulative mean normalized difference function (CMNDF)
  const cmndf = new Float32Array(maxLag + 1);
  cmndf[0] = 1;
  let runningSum = 0;
  for (let tau = 1; tau <= maxLag; tau++) {
    runningSum += diff[tau];
    cmndf[tau] = runningSum > 0 ? (diff[tau] * tau) / runningSum : 1;
  }

  // Step 3: Find first local minimum below threshold
  const threshold = 0.16;
  let bestTau = -1;
  for (let tau = minLag; tau < maxLag; tau++) {
    if (cmndf[tau] < threshold) {
      while (tau + 1 < maxLag && cmndf[tau + 1] < cmndf[tau]) {
        tau++;
      }
      bestTau = tau;
      break;
    }
  }

  // Fallback: global minimum if clarity is decent
  if (bestTau === -1) {
    let minVal = 1;
    for (let tau = minLag; tau < maxLag; tau++) {
      if (cmndf[tau] < minVal) {
        minVal = cmndf[tau];
        bestTau = tau;
      }
    }
    if (minVal > 0.32 || bestTau === -1) return null;
  }

  // Step 4: Parabolic interpolation around bestTau
  let refinedTau = bestTau;
  if (bestTau > 1 && bestTau < maxLag) {
    const s0 = cmndf[bestTau - 1];
    const s1 = cmndf[bestTau];
    const s2 = cmndf[bestTau + 1];
    const denom = 2 * (2 * s1 - s2 - s0);
    if (Math.abs(denom) > 1e-6) {
      refinedTau = bestTau + (s2 - s0) / denom;
    }
  }

  const frequency = sampleRate / refinedTau;
  const clarity = Math.max(0, Math.min(1, 1 - cmndf[bestTau]));
  if (frequency < 65 || frequency > 900) return null;
  return { frequency, clarity };
}
