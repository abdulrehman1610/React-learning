import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function NavBar({ cartCount = 0 }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const trimmed = query.trim()
    setSearchOpen(false)
    navigate(trimmed ? `/menu?q=${encodeURIComponent(trimmed)}` : '/menu')
  }

  return (
    <header
      role="banner"
      className="relative z-30 flex items-center justify-between pb-3 pointer-events-none min-[861px]:h-[var(--nav-h)] min-[861px]:items-start min-[861px]:pb-0"
    >
      <div className="flex items-center pointer-events-auto">
        <Link
          to="/"
          aria-label="Smash Burger Home"
          className="inline-flex items-center justify-center w-[78px] h-[54px] min-[861px]:w-[var(--logo-w)] min-[861px]:h-[var(--nav-h)] rounded-full bg-crimson transition duration-200 hover:scale-[1.03] hover:bg-crimson-hover"
        >
          <svg
            className="w-[44px] h-[36px] min-[861px]:w-[calc(var(--s)*0.54)] min-[861px]:h-[calc(var(--s)*0.44)]"
            viewBox="0 0 64 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Golden domed sesame top bun */}
            <path
              d="M11 20.5C11 9.8 19.8 4.5 32 4.5C44.2 4.5 53 9.8 53 20.5C53 21.8 52 22.5 50.5 22.5H13.5C12 22.5 11 21.8 11 20.5Z"
              fill="#FCC436"
            />
            <path
              d="M12 19.5C18 18.3 46 18.3 52 19.5C52.4 21.2 51.6 22.5 50.2 22.5H13.8C12.4 22.5 11.6 21.2 12 19.5Z"
              fill="#E99A24"
            />
            {/* Sesame seeds */}
            <ellipse cx="22" cy="11.5" rx="1.8" ry="0.95" transform="rotate(-20 22 11.5)" fill="#FFF3C4" />
            <ellipse cx="29" cy="8.8" rx="1.9" ry="0.95" transform="rotate(-6 29 8.8)" fill="#FFF3C4" />
            <ellipse cx="36.5" cy="9.2" rx="1.9" ry="0.95" transform="rotate(8 36.5 9.2)" fill="#FFF3C4" />
            <ellipse cx="43" cy="12" rx="1.8" ry="0.95" transform="rotate(22 43 12)" fill="#FFF3C4" />
            <ellipse cx="26" cy="14.5" rx="1.7" ry="0.9" transform="rotate(-8 26 14.5)" fill="#FFF3C4" />
            <ellipse cx="33" cy="13.5" rx="1.7" ry="0.9" fill="#FFF3C4" />
            <ellipse cx="39.5" cy="15" rx="1.7" ry="0.9" transform="rotate(10 39.5 15)" fill="#FFF3C4" />

            {/* Melting cheese drips */}
            <path
              d="M12.5 23.5H51.5V28.5C49 28.5 48.5 32.5 46.5 32.5C44.5 32.5 44 28 41.5 28C39 28 38 34 35.5 34C33 34 32.5 28.5 29.5 28.5C26.5 28.5 25.5 35 23 35C20.5 35 19.8 29 17 29C14.5 29 13.5 31.5 12.5 29.5V23.5Z"
              fill="#FCC436"
            />

            {/* Golden bottom bun */}
            <rect x="13" y="39" width="38" height="8" rx="4" fill="#F6B22B" />
            <path
              d="M13.5 43.5H50.5C49.8 45.7 47.9 47 45.5 47H18.5C16.1 47 14.2 45.7 13.5 43.5Z"
              fill="#E48F1E"
            />

            {/* Bold condensed SMASH wordmark */}
            <text
              x="32"
              y="37.2"
              textAnchor="middle"
              fill="#FFFDF0"
              stroke="#6B1214"
              strokeWidth="3.6"
              strokeLinejoin="round"
              paintOrder="stroke"
              fontFamily="Anton, Impact, sans-serif"
              fontSize="16.2"
              letterSpacing="0.4"
            >
              SMASH
            </text>
          </svg>
        </Link>
      </div>

      <nav
        aria-label="Primary actions"
        className="relative flex items-center gap-2 min-[861px]:gap-[var(--nav-gap)] pointer-events-auto"
      >
        {searchOpen && (
          <form
            onSubmit={handleSearchSubmit}
            className="fixed top-[76px] inset-x-3.5 z-50 min-[861px]:absolute min-[861px]:top-1/2 min-[861px]:inset-x-auto min-[861px]:right-[calc(100%+14px)] min-[861px]:-translate-y-1/2"
          >
            <input
              type="search"
              placeholder="Search burgers..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
              aria-label="Search burgers"
              className="w-full min-[861px]:w-[220px] h-12 px-[18px] rounded-full border-2 border-crimson bg-cream-bright text-ink text-[13.5px] font-medium outline-none shadow-[0_10px_24px_rgba(26,20,18,0.14)]"
            />
          </form>
        )}

        <button
          type="button"
          aria-label="Search menu"
          aria-expanded={searchOpen}
          onClick={() => setSearchOpen((prev) => !prev)}
          className="relative inline-flex items-center justify-center w-[52px] h-[52px] min-[861px]:w-[var(--nav-circle)] min-[861px]:h-[var(--nav-h)] rounded-full border-0 bg-crimson text-cream cursor-pointer transition duration-200 hover:-translate-y-px hover:bg-crimson-hover"
        >
          <svg
            className="w-5 h-5 min-[861px]:w-[calc(var(--s)*0.22)] min-[861px]:h-[calc(var(--s)*0.22)]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="10.8" cy="10.8" r="7.2" />
            <path d="M19.8 19.8L16.1 16.1" />
          </svg>
        </button>

        <Link
          to="/cart"
          aria-label={`Shopping bag with ${cartCount} items`}
          className="relative inline-flex items-center justify-center w-[52px] h-[52px] min-[861px]:w-[var(--nav-circle)] min-[861px]:h-[var(--nav-h)] rounded-full bg-crimson text-cream transition duration-200 hover:-translate-y-px hover:bg-crimson-hover"
        >
          <svg
            className="w-[19px] h-[20px] min-[861px]:w-[calc(var(--s)*0.20)] min-[861px]:h-[calc(var(--s)*0.21)]"
            viewBox="0 0 22 23"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M7.6 7.5V6.2C7.6 4.3 9.1 2.8 11 2.8C12.9 2.8 14.4 4.3 14.4 6.2V7.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <rect x="3.5" y="7" width="15" height="13.2" rx="4.2" fill="currentColor" />
            <circle cx="8.2" cy="10.6" r="1.05" fill="#921A1C" />
            <circle cx="13.8" cy="10.6" r="1.05" fill="#921A1C" />
          </svg>
          {cartCount > 0 && (
            <span className="absolute top-1.5 right-1.5 min-[861px]:top-[16%] min-[861px]:right-[16%] min-w-[19px] h-[19px] px-1 rounded-full bg-yellow text-crimson-deep text-[10.5px] font-extrabold inline-flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </Link>

        <Link
          to="/order"
          className="inline-flex items-center justify-center h-[52px] px-[22px] min-[861px]:w-[var(--nav-order-w)] min-[861px]:h-[var(--nav-h)] min-[861px]:px-0 rounded-full bg-crimson text-gold-nav text-[12px] min-[861px]:text-[calc(var(--s)*0.135)] font-medium tracking-[0.04em] whitespace-nowrap transition duration-200 hover:-translate-y-px hover:bg-crimson-hover hover:text-yellow"
        >
          ORDER NOW
        </Link>
      </nav>
    </header>
  )
}
