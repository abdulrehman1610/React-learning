import { Link, useSearchParams } from 'react-router-dom'

export default function PlaceholderPage({ title, subtitle }) {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q')

  return (
    <section className="mt-6 px-8 py-16 rounded-[28px] bg-white border-[1.5px] border-crimson text-center">
      <h1 className="m-0 mb-3 font-display text-[clamp(40px,6vw,64px)] text-crimson uppercase tracking-[0.02em]">
        {title}
      </h1>
      <p className="mx-auto mb-7 max-w-[460px] text-[#4d413c]">
        {query ? `Showing results for "${query}". ` : ''}
        {subtitle}
      </p>
      <Link
        to="/"
        className="inline-flex items-center h-[46px] px-[26px] rounded-full bg-crimson text-cream text-xs font-bold tracking-[0.08em] transition hover:bg-crimson-hover"
      >
        BACK TO HOME
      </Link>
    </section>
  )
}
