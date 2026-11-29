// Decorative hand-drawn cats that sit on the top edge of a box (footer, cards).
// The parent must be `relative` and must not clip overflow.
const SIZES: Record<number, string> = {
  1: 'w-20 sm:w-24',
  2: 'w-20 sm:w-24',
  3: 'w-28 sm:w-32',
  4: 'w-20 sm:w-24',
}

export default function PeekCat({ cat = 1, className = 'right-6 sm:right-12' }: { cat?: 1 | 2 | 3 | 4; className?: string }) {
  return (
    <img
      src={`/images/cat-${cat}.webp`}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className={`pointer-events-none select-none absolute bottom-full -mb-3 h-auto drop-shadow-sm ${SIZES[cat]} ${className}`}
    />
  )
}
