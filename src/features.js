export function formatRemaining(endsAtMs, nowMs = Date.now()) {
  if (!endsAtMs) return "Offer ended";
  const diff = endsAtMs - nowMs;
  if (diff <= 0) return "Offer ended";

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  return `${hours}h ${minutes}m ${seconds}s remaining`;
}
