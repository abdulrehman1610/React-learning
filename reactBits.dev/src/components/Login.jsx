import { useState } from 'react'
import HoloMosaic from './HoloMosaic'
// import Silk from './Silk'

// Generates a smooth rounded-rectangle glass bevel normal map for optical edge refraction
function createGlassBevelMap(size = 160) {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  const img = ctx.createImageData(size, size)
  const data = img.data
  const bevel = 0.16 // outer 16% rim bends light like a beveled glass pane
  const radius = 0.12

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x + 0.5) / size - 0.5
      const v = (y + 0.5) / size - 0.5

      // Signed distance to rounded box (half-size = 0.5)
      const qx = Math.abs(u) - (0.5 - radius)
      const qy = Math.abs(v) - (0.5 - radius)
      const ox = Math.max(qx, 0)
      const oy = Math.max(qy, 0)
      const outLen = Math.hypot(ox, oy)
      const dist = outLen + Math.min(Math.max(qx, qy), 0) - radius // <= 0 inside

      // Depth from edge into the card (0 at outer edge -> 1 past bevel)
      const edgeDepth = Math.min(1, Math.max(0, -dist / bevel))
      // Smooth curved glass lens profile: steep bend at rim, flat (0) in center
      const bend = Math.pow(1 - edgeDepth, 2.2)

      // Outward surface normal
      let nx = 0
      let ny = 0
      if (outLen > 0.0001) {
        nx = (ox / outLen) * Math.sign(u)
        ny = (oy / outLen) * Math.sign(v)
      } else if (qx > qy) {
        nx = Math.sign(u)
      } else {
        ny = Math.sign(v)
      }

      const idx = (y * size + x) * 4
      data[idx] = Math.round(128 + nx * bend * 127)     // R -> X refraction
      data[idx + 1] = Math.round(128 + ny * bend * 127) // G -> Y refraction
      data[idx + 2] = 128
      data[idx + 3] = 255
    }
  }

  ctx.putImageData(img, 0, 0)
  return canvas.toDataURL('image/png')
}

function Login() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [bevelMap] = useState(() =>
    typeof document !== 'undefined' ? createGlassBevelMap() : ''
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSent(true)
  }

  return (
    <div className="relative min-h-screen w-full bg-[#0b0b0c] flex flex-col items-center justify-center px-4 py-10 text-white overflow-hidden">
      {/* Hidden SVG Optical Glass Refraction Filter */}
      <svg className="pointer-events-none fixed h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="optical-glass-refract" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
            {bevelMap && (
              <>
                <feImage
                  href={bevelMap}
                  x="0"
                  y="0"
                  width="100%"
                  height="100%"
                  preserveAspectRatio="none"
                  result="bevelMap"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="bevelMap"
                  scale="22"
                  xChannelSelector="R"
                  yChannelSelector="G"
                  result="refracted"
                />
                {/* Subtle chromatic dispersion (prism split on the beveled edge) */}
                <feColorMatrix
                  in="refracted"
                  type="matrix"
                  values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
                  result="rChan"
                />
                <feOffset in="rChan" dx="0.8" dy="0" result="rShift" />
                <feColorMatrix
                  in="refracted"
                  type="matrix"
                  values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
                  result="gChan"
                />
                <feColorMatrix
                  in="refracted"
                  type="matrix"
                  values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
                  result="bChan"
                />
                <feOffset in="bChan" dx="-0.8" dy="0" result="bShift" />
                <feBlend in="rShift" in2="gChan" mode="screen" result="rg" />
                <feBlend in="rg" in2="bShift" mode="screen" />
              </>
            )}
          </filter>
        </defs>
      </svg>

      {/* Full-screen HoloMosaic WebGL Background */}
      <div className="fixed inset-0 z-0">
        <HoloMosaic
          color="#0b0b0c"
          metalColor="#d4dae6"
          spectrum="cool"
          tileSize={1.15}
          gap={0.07}
          scatter={0.25}
          tilt={0.28}
          saturation={0.08}
          intensity={0.75}
          ripple={0.45}
          glitter={0.35}
          sheen={0.5}
          grain={0.06}
          speed={0.3}
          intro
          mouseInteraction
          flipOnClick={false}
          roundness={0.18}
          bevel={0.3}
          rotation={0}
          swirl={0.8}
          bands={1.2}
          softness={0.6}
          variation={0}
          filter="none"
          filterSize={1}
          fade={0.15}
          opacity={0.9}
          mouseStrength={0.8}
          mouseRadius={0.24}
          lightMode={false}
        />
      </div>

      {/* Subtle dark veil for contrast */}
      <div className="fixed inset-0 z-0 bg-black/25 pointer-events-none" />

      {/* Login Card — Thick Beveled Optical Glass */}
      <div className="relative z-10 overflow-hidden w-full max-w-[420px] rounded-3xl bg-white/[0.025] backdrop-blur-[3px] backdrop-brightness-110 backdrop-contrast-110 backdrop-saturate-150 border border-white/25 ring-1 ring-inset ring-white/10 p-8 sm:p-9 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.55),inset_0_-1.5px_1px_rgba(255,255,255,0.14),inset_1.5px_0_1px_rgba(255,255,255,0.22),inset_-1.5px_0_1px_rgba(255,255,255,0.08),0_30px_80px_rgba(0,0,0,0.7)]">
        {/* Optical edge-refraction backdrop layer (bends background tiles along glass bevel) */}
        {bevelMap && (
          <div
            className="pointer-events-none absolute inset-0 rounded-3xl"
            style={{ backdropFilter: 'url(#optical-glass-refract)' }}
          />
        )}

        {/* Razor-thin top specular rim + prism caustic */}
        <div className="pointer-events-none absolute inset-x-7 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/80 to-transparent" />
        <div className="pointer-events-none absolute inset-x-10 top-[1.5px] h-px bg-gradient-to-r from-transparent via-cyan-200/35 to-transparent" />

        {/* Subtle crisp angled glass sheen */}
        <div
          className="pointer-events-none absolute inset-0 rounded-3xl"
          style={{
            background:
              'linear-gradient(130deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.025) 18%, rgba(255,255,255,0) 38%, rgba(255,255,255,0) 78%, rgba(200,220,255,0.05) 100%)'
          }}
        />

        {/* Subtle bottom edge internal reflection */}
        <div className="pointer-events-none absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

        {/*
        <div className="absolute inset-0 z-0">
          <Silk
            color="#5227FF"
            sheenColor="#ffffff"
            speed={3.5}
            scale={1}
            rotation={0}
            sheen={0.45}
            depth={0.55}
            glow={0.3}
            noiseIntensity={1.2}
            mouseInteraction
            clickRipple
            intro
          />
        </div>

        <div className="absolute inset-0 z-0 bg-black/55 pointer-events-none" />
        */}

        {/* Card Content */}
        <div className="relative z-10">
          {/* Logo */}
          <div className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-[0_4px_16px_rgba(0,0,0,0.3)]">
            <span className="w-3 h-3 bg-[#141414] rotate-45 rounded-[1px]" />
          </div>

          {/* Heading */}
          <h1 className="text-[26px] font-semibold tracking-tight text-white leading-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
            Sign in to Tabs
          </h1>
          <p className="text-sm text-neutral-300 mt-1.5 mb-7">
            We&apos;ll email you a magic link. No password needed.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-neutral-100 mb-2"
            >
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (sent) setSent(false)
              }}
              placeholder="you@company.example"
              className="w-full rounded-full bg-black/30 backdrop-blur-[4px] border border-white/20 focus:border-white/50 px-4 py-3 text-sm text-white placeholder-neutral-400 outline-none transition-colors shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.28),inset_0_-1px_0.5px_rgba(0,0,0,0.35)]"
            />

            <button
              type="submit"
              className="w-full rounded-full bg-white hover:bg-neutral-200 active:scale-[0.99] text-neutral-950 font-medium text-sm py-3 mt-4 transition cursor-pointer shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
            >
              {sent ? 'Magic link sent' : 'Send magic link'}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 text-center text-sm text-neutral-300">or</div>

          {/* OAuth Buttons */}
          <div className="space-y-3">
            <button
              type="button"
              className="w-full rounded-full bg-white/[0.03] hover:bg-white/[0.09] backdrop-blur-[4px] border border-white/20 text-white font-medium text-sm py-3 flex items-center justify-center gap-2.5 transition-colors cursor-pointer shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.3),inset_0_-1px_0.5px_rgba(255,255,255,0.06)]"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
              </svg>
              Continue with Google
            </button>

            <button
              type="button"
              className="w-full rounded-full bg-white/[0.03] hover:bg-white/[0.09] backdrop-blur-[4px] border border-white/20 text-white font-medium text-sm py-3 flex items-center justify-center gap-2.5 transition-colors cursor-pointer shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.3),inset_0_-1px_0.5px_rgba(255,255,255,0.06)]"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
              Continue with GitHub
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <p className="relative z-10 text-sm text-neutral-400 mt-7 text-center">
        New to Tabs?{' '}
        <a href="#" className="font-semibold text-white hover:underline">
          Create an account
        </a>
      </p>
      <p className="relative z-10 text-xs text-neutral-400 mt-3.5 text-center">
        By continuing, you agree to our{' '}
        <a href="#" className="underline underline-offset-2 hover:text-neutral-200">
          terms
        </a>{' '}
        and{' '}
        <a href="#" className="underline underline-offset-2 hover:text-neutral-200">
          privacy policy
        </a>
        .
      </p>
    </div>
  )
}

export default Login
