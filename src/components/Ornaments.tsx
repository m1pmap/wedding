import { useId } from 'react'

export function LaceBand({ className = '' }: { className?: string }) {
  const patternId = `lace-${useId().replace(/:/g, '')}`
  return (
    <svg className={className} viewBox="0 0 1440 112" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <pattern id={patternId} width="144" height="104" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1.15">
            <path d="M0 9c24 0 24 18 48 18s24-18 48-18 24 18 48 18" />
            <path d="M0 27c24 0 24 19 48 19s24-19 48-19 24 19 48 19" opacity=".45" />
            <path d="M72 27C47 43 43 62 56 77c9 10 25 4 25-9 0-12-15-15-20-5" />
            <path d="M72 27c25 16 29 35 16 50-9 10-25 4-25-9 0-12 15-15 20-5" />
            <path d="M72 43c-8 13-8 30 0 43 8-13 8-30 0-43Z" />
            <path d="M48 49c-16 0-25 9-25 20 0 12 14 16 21 7 6-8-1-18-9-13M96 49c16 0 25 9 25 20 0 12-14 16-21 7-6-8 1-18 9-13" />
            <path d="M37 84c12-4 24 0 35 20 11-20 23-24 35-20M52 91c-7 0-12 5-12 12m52-12c7 0 12 5 12 12" />
            <circle cx="72" cy="96" r="3" /><circle cx="20" cy="87" r="2" /><circle cx="124" cy="87" r="2" />
          </g>
        </pattern>
      </defs>
      <rect width="1440" height="112" fill={`url(#${patternId})`} />
    </svg>
  )
}

export function LaceMedallion({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 520 620" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.25">
        <path d="M260 42C144 42 67 156 67 304s77 274 193 274 193-127 193-274S376 42 260 42Z" />
        <path d="M260 58C151 58 83 165 83 304s68 258 177 258 177-119 177-258S369 58 260 58Z" strokeDasharray="2 8" />
        {Array.from({ length: 18 }).map((_, index) => {
          const angle = index * 20
          return (
            <g key={angle} transform={`rotate(${angle} 260 310)`}>
              <path d="M260 43c-17 18-18 37 0 52 18-15 17-34 0-52Z" />
              <path d="M260 59c-7 7-7 15 0 22 7-7 7-15 0-22Z" />
              <circle cx="260" cy="101" r="3" />
            </g>
          )
        })}
        <path d="M153 402c-30-41-27-102 10-132 34-28 77-9 70 27-6 30-46 30-50 5-3-19 20-25 28-12M367 402c30-41 27-102-10-132-34-28-77-9-70 27 6 30 46 30 50 5 3-19-20-25-28-12" opacity=".65" />
        <path d="M143 425c44 9 79 30 117 79 38-49 73-70 117-79M177 465c29-1 55 11 83 41 28-30 54-42 83-41" opacity=".65" />
      </g>
    </svg>
  )
}

export function BotanicalBranch({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg className={`${className} ${flip ? 'botanical--flip' : ''}`} viewBox="0 0 260 170" fill="none" aria-hidden="true">
      <g className="botanical__drawing" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path pathLength="1" d="M14 157c55-21 86-55 111-91 24-34 49-46 119-50" />
        <path pathLength="1" d="M80 116c-29 1-45-10-51-31 25-2 43 8 51 31ZM105 88c-24-9-33-25-28-46 23 7 34 22 28 46ZM131 60c-14-17-15-33-4-48 17 13 19 29 4 48Z" />
        <path pathLength="1" d="M100 97c27 4 45-3 56-22-25-8-43 0-56 22ZM132 65c26 1 43-8 51-27-24-5-41 5-51 27ZM169 37c20 12 37 12 53-2-17-14-35-13-53 2Z" />
        <path pathLength="1" d="M49 139c-13-1-23-7-29-19 14-3 24 4 29 19ZM213 23c11-14 23-18 37-12-8 15-20 19-37 12Z" />
        <circle cx="148" cy="49" r="3" /><circle cx="62" cy="128" r="2.5" /><circle cx="195" cy="29" r="2.5" />
      </g>
    </svg>
  )
}

export function FineDivider({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 32" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1">
        <path d="M0 16h114c14 0 18-10 29-10 8 0 9 10 7 10-4 0-5-10 3-10 11 0 13 10 24 10h123" />
        <path d="M143 23c7-7 14-7 17 0-3 7-10 7-17 0Z" />
      </g>
    </svg>
  )
}

export function MapSketch({ variant }: { variant: 'registry' | 'restaurant' }) {
  const shift = variant === 'registry' ? 0 : 42
  return (
    <svg className="map-sketch" viewBox="0 0 520 250" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeLinecap="round">
        <path d="M-20 201C97 150 111 80 212 74c109-7 130 78 330 33" strokeWidth="18" opacity=".08" />
        <path d="M-20 201C97 150 111 80 212 74c109-7 130 78 330 33" strokeWidth="1.3" strokeDasharray="5 8" opacity=".65" />
        <path d={`M${35 + shift} 15c35 55 61 89 133 112s132 14 181 100M391-10c-27 54-40 103-20 148s60 70 86 116`} strokeWidth="1" opacity=".28" />
        <path d="M29 57h72m-53 29h92M331 173h118m-88 28h109M251 24h68" strokeWidth="1" opacity=".22" />
        <g transform={`translate(${variant === 'registry' ? 211 : 322} ${variant === 'registry' ? 74 : 91})`}>
          <path d="M0-31c-17 0-29 12-29 28 0 22 29 45 29 45S29 19 29-3C29-19 17-31 0-31Z" fill="var(--paper)" strokeWidth="1.5" />
          <circle cy="-4" r="8" strokeWidth="1.5" />
        </g>
      </g>
      <g fill="currentColor" opacity=".35" fontFamily="Manrope" fontSize="9" letterSpacing="2">
        <text x="22" y="232">ЯНДЕКС КАРТЫ</text>
        <text x="413" y="32">05 · 06 · 27</text>
      </g>
    </svg>
  )
}
