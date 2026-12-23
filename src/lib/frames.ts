export const FRAME_COUNT = 92;

export function getFramePath(index: number): string {
  const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(index)));
  const padded = String(clamped).padStart(3, "0");
  return `/sequence/frame_${padded}.webp`;
}
