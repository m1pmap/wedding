import { Heart } from 'lucide-react'
import type { Invitation } from '../data/wedding'
import './GuestGreeting.css'

type GuestGreetingProps = {
  invitation: Invitation
  closing: boolean
  onReveal: () => void
}

export function GuestGreeting({ invitation, closing, onReveal }: GuestGreetingProps) {
  return (
    <div
      className={`guest-intro guest-greeting-shell ${closing ? 'is-closing' : ''}`}
      aria-label="Персональное приветствие"
      aria-hidden={closing}
    >
      <div className="guest-greeting__petals" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="guest-greeting">
        <p className="guest-greeting__eyebrow">Приглашение на свадьбу</p>
        <p className="guest-greeting__address">{invitation.address}</p>
        <p className="guest-greeting__names">{invitation.greeting}</p>
        <div className="guest-greeting__divider" aria-hidden="true">
          <span />
          <Heart size={13} strokeWidth={1.4} />
          <span />
        </div>
        <p className="guest-greeting__invite">Мы будем счастливы разделить с вами самый важный день</p>
        <button className="guest-greeting__button" type="button" onClick={onReveal}>
          Открыть приглашение
          <Heart size={15} strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}