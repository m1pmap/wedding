import { useEffect, useMemo, useState } from 'react'
import { invitations, type Invitation } from '../data/wedding'

type GuestResult = {
  invitation: Invitation | null
  attempted: boolean
  unknownSlug: string
}

function decodeSlug(value: string) {
  try {
    return decodeURIComponent(value).trim().toLocaleLowerCase()
  } catch {
    return value.trim().toLocaleLowerCase()
  }
}

function resolveGuest(): GuestResult {
  const params = new URLSearchParams(window.location.search)
  const querySlug = params.get('g') || params.get('guests')
  const rawHash = window.location.hash
  const routeHash = rawHash.startsWith('#/') ? rawHash.slice(2) : ''
  const directHash = rawHash.startsWith('#') ? rawHash.slice(1) : ''
  const matchingDirectHash = invitations.some((item) => item.slug === decodeSlug(directHash))
  const pathPart = window.location.pathname.split('/').filter(Boolean).pop() || ''
  const pathSlug = pathPart !== 'index.html' && invitations.some((item) => item.slug === decodeSlug(pathPart)) ? pathPart : ''
  const slug = decodeSlug(querySlug || routeHash || (matchingDirectHash ? directHash : '') || pathSlug)

  return {
    invitation: invitations.find((item) => item.slug === slug) || null,
    attempted: Boolean(querySlug || routeHash || matchingDirectHash || pathSlug),
    unknownSlug: slug,
  }
}

export function useGuestInvitation() {
  const [result, setResult] = useState<GuestResult>(() => resolveGuest())

  useEffect(() => {
    const onLocationChange = () => {
      const hash = window.location.hash
      const params = new URLSearchParams(window.location.search)
      // Обычные якоря разделов не должны сбрасывать персональное приглашение.
      if (hash.startsWith('#/') || params.has('g') || params.has('guests') || invitations.some((item) => `#${item.slug}` === hash)) {
        setResult(resolveGuest())
      }
    }
    window.addEventListener('hashchange', onLocationChange)
    window.addEventListener('popstate', onLocationChange)
    return () => {
      window.removeEventListener('hashchange', onLocationChange)
      window.removeEventListener('popstate', onLocationChange)
    }
  }, [])

  useEffect(() => {
    document.title = result.invitation
      ? `${result.invitation.names.join(' и ')} — приглашение Анастасии и Павла`
      : 'Анастасия и Павел — 5 июня 2027'
  }, [result.invitation])

  const assignedSeats = useMemo(() => result.invitation?.seats || [], [result.invitation])
  return { ...result, assignedSeats }
}
