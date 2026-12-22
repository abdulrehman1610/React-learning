import { Link } from 'react-router-dom'
import leftBurgerPhoto from '../../design/image-import-67.png'
import rightBurgerPhoto from '../../design/image-import-89.png'

export default function About() {
  return (
    <section
      aria-labelledby="about-heading"
      className="relative w-full py-16 sm:py-20 lg:py-[clamp(88px,8.8vw,156px)] px-2 sm:px-6 overflow-hidden"
    >
      <div className="relative mx-auto w-full max-w-[1840px] flex flex-col items-center">
        {/* Display Heading with Tilted Yellow Sticker anchored over "bites." */}
        <div className="relative inline-block max-w-full text-center">
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center rounded-full bg-yellow text-crimson font-sans font-semibold uppercase tracking-[0.04em] whitespace-nowrap select-none mb-3 px-4 py-1.5 text-[11px] rotate-[8deg] lg:mb-0 lg:absolute lg:-top-[24%] lg:-right-[3.4%] lg:px-[clamp(16px,1.45vw,28px)] lg:py-[clamp(6px,0.58vw,11px)] lg:text-[clamp(10px,0.76vw,14.5px)] lg:rotate-[16deg] shadow-[0_2px_10px_rgba(26,20,18,0.04)]"
          >
            MADE FOR CRAVINGS
          </span>

          <h2
            id="about-heading"
            className="m-0 font-condensed font-extrabold text-crimson tracking-[-0.015em] leading-[0.98] text-[clamp(40px,9vw,68px)] lg:whitespace-nowrap lg:text-[clamp(54px,5.6vw,108px)]"
          >
            Big flavours. Fresh ingredients. No boring bites.
          </h2>
        </div>

        {/* Manifesto Copy + Asymmetric Flanking Square Snapshots */}
        <div className="relative w-full mt-8 sm:mt-10 lg:mt-[clamp(44px,4.8vw,86px)] flex flex-col items-center">
          <p className="m-0 mx-auto max-w-[44ch] text-center font-sans font-normal uppercase text-olive-copy text-[clamp(13.5px,1.42vw,25.5px)] leading-[1.48] tracking-[0.012em]">
            WE MAKE BURGERS THE WAY THEY SHOULD BE JUICY, MESSY, LOADED WITH
            FLAVOUR, AND MADE FRESH EVERY TIME. FROM THE FIRST BITE TO THE LAST,
            EVERYTHING IS STACKED FOR MAXIMUM SATISFACTION.
          </p>

          {/* Mobile / Tablet Image Pair */}
          <div className="mt-8 flex items-center justify-center gap-5 lg:hidden">
            <img
              src={leftBurgerPhoto}
              alt="Hands holding a freshly stacked smash burger"
              className="w-24 sm:w-28 aspect-square object-cover object-center"
            />
            <img
              src={rightBurgerPhoto}
              alt="Hand holding a melted cheeseburger against a blue backdrop"
              className="w-20 sm:w-24 aspect-square object-cover object-center"
            />
          </div>

          {/* Desktop Asymmetric Left Square Snapshot (sits lower, bridging paragraph & CTA) */}
          <img
            src={leftBurgerPhoto}
            alt="Hands holding a freshly stacked smash burger"
            className="hidden lg:block absolute left-[4.8%] -bottom-[68%] w-[clamp(96px,7.5vw,144px)] aspect-square object-cover object-center select-none"
          />

          {/* Desktop Asymmetric Right Square Snapshot (sits higher beside paragraph lines 1-3) */}
          <img
            src={rightBurgerPhoto}
            alt="Hand holding a melted cheeseburger against a blue backdrop"
            className="hidden lg:block absolute right-[6.8%] -top-[4%] w-[clamp(80px,6.25vw,120px)] aspect-square object-cover object-center select-none"
          />
        </div>

        {/* Centered Kissing Crimson CTA: MORE ABOUT US + 8-Dot Diagonal Arrow Circle */}
        <div className="group/about-cta mt-9 sm:mt-11 lg:mt-[clamp(42px,3.8vw,70px)] inline-flex items-center">
          <Link
            to="/about"
            className="inline-flex items-center justify-center h-[52px] px-7 lg:h-[clamp(52px,4.2vw,74px)] lg:px-[clamp(26px,2.2vw,40px)] rounded-full bg-crimson text-gold-nav text-[11.5px] lg:text-[clamp(11.5px,0.84vw,15px)] font-medium tracking-[0.045em] uppercase whitespace-nowrap transition duration-200 group-hover/about-cta:bg-crimson-hover group-hover/about-cta:text-yellow"
          >
            MORE ABOUT US
          </Link>
          <Link
            to="/about"
            aria-label="More about us"
            className="-ml-px inline-flex items-center justify-center w-[46px] h-[46px] lg:w-[clamp(46px,3.8vw,67px)] lg:h-[clamp(46px,3.8vw,67px)] rounded-full bg-crimson text-gold-nav transition duration-200 group-hover/about-cta:bg-crimson-hover group-hover/about-cta:text-yellow group-hover/about-cta:translate-x-[3px]"
          >
            <svg
              className="w-3.5 h-3.5 lg:w-[clamp(13px,1.02vw,18px)] lg:h-[clamp(13px,1.02vw,18px)]"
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
    </section>
  )
}
