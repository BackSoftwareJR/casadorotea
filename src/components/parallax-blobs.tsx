/** Macchie di colore ferme. Niente movimento legato allo scroll: pesa meno e non disturba chi preferisce meno animazioni. */
export function ParallaxBlobs() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      <div className="absolute -right-32 top-[15%] h-96 w-96 rounded-full bg-gold/20 blur-3xl" />
      <div className="absolute -left-24 top-[45%] h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
      <div className="absolute left-1/2 top-[60%] h-80 w-80 -translate-x-1/2 rounded-full bg-sage/10 blur-3xl" />
    </div>
  );
}
