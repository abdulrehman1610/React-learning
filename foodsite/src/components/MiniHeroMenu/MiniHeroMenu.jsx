/*
 * Exact C1-tangent stepped silhouette for the 266x184 MiniHeroMenu card:
 * - 46px rounded left corners
 * - 24px convex top-right lobe flowing into a 34px concentric concave arc
 *   around the left '<' circle button (center 186,24)
 * - 63px full pill semicircle on the right shelf (y: 58..184)
 */
const CARD_PATH =
  'M 46 0 L 128 0 A 24 24 0 0 1 152 24 A 34 34 0 0 0 186 58 L 203 58 A 63 63 0 0 1 203 184 L 46 184 A 46 46 0 0 1 0 138 L 0 46 A 46 46 0 0 1 46 0 Z'

export default function MiniHeroMenu({
  burger,
  onPrev,
  onNext,
  onQuickAdd,
  currentIndex,
  total,
}) {
  const titleWords = burger.shortName.split(' ')
  const firstLine = titleWords[0]
  const secondLine = titleWords.slice(1).join(' ')

  return (
    <aside
      aria-label="Featured burger switcher"
      className="group relative w-[256px] aspect-[266/184] min-[861px]:w-[var(--mini-w)] min-[861px]:h-[var(--mini-h)] select-none"
    >
      {/* Top-right circular arrow buttons scaled proportionally to the 266x184 card */}
      <div className="absolute top-0 right-0 z-10 flex w-[39.1%] h-[26.1%] justify-between">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous featured burger"
          className="group/prev inline-flex items-center justify-center h-full aspect-square rounded-full border-0 bg-crimson text-cream cursor-pointer transition duration-200 hover:scale-105 hover:bg-crimson-hover active:scale-95"
        >
          <svg
            className="w-[30%] h-[30%] opacity-50 transition-opacity duration-200 group-hover/prev:opacity-100"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next featured burger"
          className="inline-flex items-center justify-center h-full aspect-square rounded-full border-0 bg-crimson text-cream cursor-pointer transition duration-200 hover:scale-105 hover:bg-crimson-hover active:scale-95"
        >
          <svg
            className="w-[30%] h-[30%]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      {/* Stepped vector card with clipped burger thumbnail */}
      <svg
        className="block w-full h-full"
        viewBox="0 0 266 184"
        shapeRendering="geometricPrecision"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <clipPath id="miniHeroCardClip">
            <path d={CARD_PATH} />
          </clipPath>
        </defs>
        <path d={CARD_PATH} className="fill-crimson" />
        <g clipPath="url(#miniHeroCardClip)">
          <image
            href={burger.thumbImage}
            x="-18"
            y="22"
            width="176"
            height="141"
            preserveAspectRatio="xMidYMid meet"
            className="origin-[70px_92px] transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </g>
      </svg>

      {/* Right shelf copy & price pill */}
      <div className="absolute left-[63.2%] top-[43%] z-[3] flex flex-col items-start gap-[calc(var(--s)*0.11)]">
        <p className="m-0 flex flex-col text-cream text-[14px] min-[861px]:text-[calc(var(--s)*0.145)] font-medium leading-[1.24]">
          <span>{firstLine}</span>
          {secondLine && <span>{secondLine}</span>}
        </p>
        <button
          type="button"
          onClick={() => onQuickAdd?.(burger)}
          title={`Add ${burger.shortName} to bag (${currentIndex + 1}/${total})`}
          className="inline-flex items-center justify-center h-7 px-3.5 min-[861px]:h-[calc(var(--s)*0.28)] min-[861px]:px-[calc(var(--s)*0.14)] rounded-full border-0 bg-cream text-crimson text-[12px] min-[861px]:text-[calc(var(--s)*0.12)] font-bold cursor-pointer transition duration-200 hover:scale-105 hover:bg-yellow"
        >
          {burger.price}
        </button>
      </div>
    </aside>
  )
}
