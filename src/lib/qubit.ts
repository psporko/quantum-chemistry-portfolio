export function qubitState(angle: number) {
  const radians = (Math.max(0, Math.min(180, angle)) * Math.PI) / 360;
  const alpha = Math.cos(radians);
  const beta = Math.sin(radians);
  return { alpha, beta, probabilityZero: alpha * alpha };
}
export function measureQubit(angle: number, sample: number): 0 | 1 {
  return sample < qubitState(angle).probabilityZero ? 0 : 1;
}
