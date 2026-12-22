import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HERO_BURGERS, HERO_TICKER_ITEMS } from '../../data/burgers'
import MiniHeroMenu from '../MiniHeroMenu/MiniHeroMenu'

export default function Hero({ onQuickAdd }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeBurger = HERO_BURGERS[activeIndex]

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_BURGERS.length) % HERO_BURGERS.length)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_BURGERS.length)
  }

  const calloutLines = activeBurger.calloutName.split('\n')

  return (
    <section
      aria-label="Featured Smash Burgers"
      className="relative w-full min-[861px]:-mt-[var(--nav-h)]"
    >
      {/* Full-viewport-height framed stage on desktop (exact 16px cream border on all 4 sides) */}
      <div className="relative w-full overflow-hidden rounded-[28px] bg-crimson px-5 pt-7 pb-[74px] flex flex-col gap-5 min-[861px]:block min-[861px]:rounded-none min-[861px]:bg-transparent min-[861px]:p-0 min-[861px]:h-[calc(100svh-32px)] min-[861px]:min-h-[600px]">
        {/*
          Full-bleed Sculpted S-Curve Crimson Stage:
          3 overlapping convex-rounded bands + 3 crisp vector SVG concave fillets
          proportionally driven by --s so every curve stays C1-tangent at all resolutions.
        */}
        <div
          aria-hidden="true"
          className="hidden min-[861px]:block absolute top-0 left-[var(--tl-step-x)] right-[var(--tr-step-x)] h-[calc(var(--top-step-y)+80px)] bg-crimson rounded-t-[var(--top-convex-r)] z-[1]"
        />
        <div
          aria-hidden="true"
          className="hidden min-[861px]:block absolute top-[var(--top-step-y)] inset-x-0 bottom-[var(--br-step-y)] bg-crimson rounded-tl-[var(--top-convex-r)] rounded-tr-[var(--top-convex-r)] rounded-br-[var(--br-convex-r)] z-[1]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-12 rounded-b-[28px] bg-crimson overflow-hidden z-[15] min-[861px]:top-[240px] min-[861px]:right-[var(--br-step-x)] min-[861px]:h-auto min-[861px]:rounded-none min-[861px]:rounded-bl-[calc(var(--s)*0.44)] min-[861px]:rounded-br-[calc(var(--s)*0.32)] min-[861px]:z-[2]"
        >
          {/* Yellow marquee strip clipped cleanly inside the bottom-left rounded band */}
          <div className="absolute inset-x-0 bottom-0 h-12 min-[861px]:h-[var(--marquee-h)] bg-yellow text-crimson flex items-center overflow-hidden z-[4]">
            <div className="flex items-center w-max animate-marquee">
              {[0, 1, 2].map((dup) => (
                <div className="flex items-center" key={dup}>
                  {HERO_TICKER_ITEMS.map((item) => (
                    <span
                      key={`${dup}-${item}`}
                      className="inline-flex items-center text-[13px] min-[861px]:text-[calc(var(--s)*0.155)] font-semibold tracking-[0.025em] uppercase whitespace-nowrap"
                    >
                      <span>{item}</span>
                      <span className="mx-4">•</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Crisp vector SVG concave S-curve inner fillets (concentric with NavBar & MiniHeroMenu) */}
        <svg
          className="hidden min-[861px]:block absolute left-[calc(var(--tl-step-x)-var(--top-fillet-r))] top-[calc(var(--top-step-y)-var(--top-fillet-r))] w-[calc(var(--top-fillet-r)*1.04)] h-[calc(var(--top-fillet-r)*1.04)] fill-crimson pointer-events-none z-[2]"
          viewBox="0 0 104 104"
          shapeRendering="geometricPrecision"
          aria-hidden="true"
        >
          <path d="M 104 0 L 100 0 A 100 100 0 0 1 0 100 L 0 104 L 104 104 Z" />
        </svg>
        <svg
          className="hidden min-[861px]:block absolute right-[calc(var(--tr-step-x)-var(--top-fillet-r))] top-[calc(var(--top-step-y)-var(--top-fillet-r))] w-[calc(var(--top-fillet-r)*1.04)] h-[calc(var(--top-fillet-r)*1.04)] fill-crimson pointer-events-none z-[2]"
          viewBox="0 0 104 104"
          shapeRendering="geometricPrecision"
          aria-hidden="true"
        >
          <path d="M 0 0 L 4 0 A 100 100 0 0 0 104 100 L 104 104 L 0 104 Z" />
        </svg>
        <svg
          className="hidden min-[861px]:block absolute right-[calc(var(--br-step-x)-var(--br-fillet-r))] bottom-[calc(var(--br-step-y)-var(--br-fillet-r))] w-[calc(var(--br-fillet-r)*1.04)] h-[calc(var(--br-fillet-r)*1.04)] fill-crimson pointer-events-none z-[2]"
          viewBox="0 0 104 104"
          shapeRendering="geometricPrecision"
          aria-hidden="true"
        >
          <path d="M 0 0 L 104 0 L 104 4 A 100 100 0 0 0 4 104 L 0 104 Z" />
        </svg>

        {/*
          Inner Composition Container:
          Fills 100% width across standard & windowed 16:9 screens (matching fullscreen view)
          and only caps extreme 21:9+ ultrawide displays.
        */}
        <div className="relative z-10 flex flex-col gap-5 min-[861px]:block min-[861px]:mx-auto min-[861px]:h-full min-[861px]:w-full min-[861px]:max-w-[calc(var(--s)*16.2)]">
          {/* Left Column: Vertically Centered Display Headline + Split Dual-Pill CTA */}
          <div className="relative z-10 flex flex-col items-start min-[861px]:absolute min-[861px]:left-[2.2%] min-[861px]:top-[var(--top-step-y)] min-[861px]:bottom-[var(--marquee-h)] min-[861px]:justify-center">
            <h1 className="m-0 flex flex-col font-display font-normal uppercase text-cream text-[clamp(56px,16vw,84px)] min-[861px]:text-[min(calc(var(--s)*1.26),17.2svh)] leading-[0.96] tracking-[0.005em]">
              <span className="block">BURGERS</span>
              <span className="block">MADE TO</span>
              <span className="block text-yellow">BE CRAVED</span>
            </h1>

            <div className="group/cta mt-[22px] min-[861px]:mt-[min(calc(var(--s)*0.5),4.5svh)] inline-flex items-center">
              <Link
                to="/order"
                className="inline-flex items-center justify-center h-[53px] px-[29px] min-[861px]:h-[calc(var(--s)*0.53)] min-[861px]:px-[calc(var(--s)*0.29)] rounded-full bg-cream text-crimson text-[12px] min-[861px]:text-[calc(var(--s)*0.12)] font-medium tracking-[0.04em] transition duration-200 group-hover/cta:bg-yellow"
              >
                ORDER NOW
              </Link>
              <Link
                to="/order"
                aria-label="Order now"
                className="-ml-px inline-flex items-center justify-center w-[47px] h-[47px] min-[861px]:w-[calc(var(--s)*0.47)] min-[861px]:h-[calc(var(--s)*0.47)] rounded-full bg-cream text-crimson transition duration-200 group-hover/cta:bg-yellow group-hover/cta:translate-x-[3px]"
              >
                <svg
                  className="w-3.5 h-3.5 min-[861px]:w-[calc(var(--s)*0.14)] min-[861px]:h-[calc(var(--s)*0.14)]"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <circle cx="3.5" cy="3.5" r="1.05" />
                  <circle cx="6.8" cy="3.5" r="1.05" />
                  <circle cx="10.1" cy="3.5" r="1.05" />
                  <circle cx="13.4" cy="3.5" r="1.05" />
                  <circle cx="13.4" cy="6.8" r="1.05" />
                  <circle cx="13.4" cy="10.1" r="1.05" />
                  <circle cx="13.4" cy="13.4" r="1.05" />
                  <circle cx="10.1" cy="6.8" r="1.05" />
                  <circle cx="6.8" cy="10.1" r="1.05" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Center Visual: Hand-held Burger overlapping BE CRAVED & Bottom Marquee */}
          <div className="relative z-[14] flex justify-center pointer-events-none min-[861px]:absolute min-[861px]:inset-0">
            <img
              key={activeBurger.id}
              src={activeBurger.heroImage}
              alt={activeBurger.shortName}
              className={
                activeBurger.isBoxHero
                  ? 'select-none object-contain object-bottom w-[min(100%,340px)] h-auto -mt-2 -mb-6 mx-auto min-[861px]:m-0 min-[861px]:absolute min-[861px]:left-[52.8%] min-[861px]:bottom-0 min-[861px]:-translate-x-1/2 min-[861px]:h-[98.5%] min-[861px]:w-auto min-[861px]:max-w-none min-[861px]:animate-burger-swap'
                  : 'select-none object-contain w-[min(85%,260px)] h-auto my-3 mx-auto min-[861px]:m-0 min-[861px]:absolute min-[861px]:left-[52%] min-[861px]:top-1/2 min-[861px]:-translate-x-1/2 min-[861px]:-translate-y-[52%] min-[861px]:h-[58%] min-[861px]:w-auto min-[861px]:drop-shadow-[0_24px_30px_rgba(45,5,7,0.42)] min-[861px]:animate-burger-swap'
              }
            />
          </div>

          {/* Right Column: Vertically Centered Brush Loop Arrow + Price Callout + Tagline */}
          <div className="relative z-[12] flex flex-col items-start gap-3 w-full min-[861px]:absolute min-[861px]:left-[68%] min-[861px]:right-[2%] min-[861px]:top-[var(--top-step-y)] min-[861px]:bottom-[var(--br-step-y)] min-[861px]:justify-center min-[861px]:w-auto min-[861px]:gap-0">
            <div className="flex items-start gap-[calc(var(--s)*0.06)] w-full">
              <svg
                className="w-24 h-auto shrink-0 min-[861px]:w-[calc(var(--s)*1.62)] min-[861px]:mt-[calc(var(--s)*0.08)]"
                viewBox="0 0 168 92"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M7 59C21 77 56 80 79 56C93 41 96 20 84 19C73 18 73 43 92 55C113 68 141 49 152 19"
                  stroke="#FBDA67"
                  strokeWidth="3.1"
                  strokeLinecap="round"
                />
                <path
                  d="M141 28L152.5 16.5L158 31"
                  stroke="#FBDA67"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M78 12.5C81.5 10.2 85.5 10.5 88.5 13"
                  stroke="#FBDA67"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M36 81.5C45 84 55 82.5 63 77.5"
                  stroke="#FBDA67"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M126 48C136 41 142 33 145.5 24.5"
                  stroke="#FBDA67"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                />
              </svg>

              <div className="flex flex-col gap-[calc(var(--s)*0.08)]">
                <p className="m-0 flex flex-col whitespace-nowrap uppercase text-yellow-soft text-[14px] min-[861px]:text-[calc(var(--s)*0.155)] font-normal tracking-[0.03em] leading-[1.35]">
                  {calloutLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </p>
                <p className="m-0 text-yellow-soft text-[15px] min-[861px]:text-[calc(var(--s)*0.165)] font-normal tracking-[0.02em]">
                  {activeBurger.price}
                </p>
              </div>
            </div>

            <p className="m-0 max-w-[320px] min-[861px]:max-w-[calc(var(--s)*2.62)] min-[861px]:mt-[min(calc(var(--s)*1.16),11svh)] min-[861px]:ml-[calc(var(--s)*1.12)] text-cream/92 text-[13px] min-[861px]:text-[calc(var(--s)*0.138)] font-normal leading-[1.48]">
              {activeBurger.description}
            </p>
          </div>
        </div>

        {/* Bottom-Right Cutout Slot: MiniHeroMenu Component */}
        <div className="relative self-center bg-cream p-3 rounded-[36px] mt-1 z-[18] min-[861px]:absolute min-[861px]:right-0 min-[861px]:bottom-0 min-[861px]:bg-transparent min-[861px]:p-0 min-[861px]:m-0 min-[861px]:rounded-none">
          <MiniHeroMenu
            burger={activeBurger}
            onPrev={handlePrev}
            onNext={handleNext}
            onQuickAdd={onQuickAdd}
            currentIndex={activeIndex}
            total={HERO_BURGERS.length}
          />
        </div>
      </div>
    </section>
  )
}
