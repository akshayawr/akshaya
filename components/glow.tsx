/**
 * Soft colour that drifts slowly behind the page, like a lava lamp.
 * Only gradients and transforms, so it stays smooth and cheap to draw.
 * It stands still for visitors who turn motion off.
 */
export function Glow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <span className="glow glow-berry" />
      <span className="glow glow-blue" />
      <span className="glow glow-small" />
    </div>
  );
}
