import { useState } from 'react'
import { Heart, MapPin } from 'lucide-react'
import { guestBySeat, wedding } from '../data/wedding'

type SeatingChartProps = {
  assignedSeats: number[]
  guestNames: string[]
}

function pluralGuests(count: number) {
  const mod100 = count % 100
  const mod10 = count % 10
  if (mod10 === 1 && mod100 !== 11) return 'гость'
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return 'гостя'
  return 'гостей'
}

export { pluralGuests }

export function SeatingChart({ assignedSeats, guestNames }: SeatingChartProps) {
  const [selectedSeat, setSelectedSeat] = useState<number | null>(assignedSeats[0] ?? null)

  const totalSeats = Math.max(0, ...guestBySeat.keys())
  const leftCount = Math.ceil(totalSeats / 2)
  const leftSeats = Array.from({ length: leftCount }, (_, index) => index + 1)
  const rightSeats = Array.from({ length: totalSeats - leftCount }, (_, index) => leftCount + index + 1)

  const renderSeat = (seat: number, side: 'left' | 'right') => {
    const name = guestBySeat.get(seat) || 'Гость'
    const isAssigned = assignedSeats.includes(seat)
    const isSelected = selectedSeat === seat
    return (
      <button
        type="button"
        key={seat}
        className={`seat seat--${side} ${isAssigned ? 'seat--assigned' : ''} ${isSelected ? 'seat--selected' : ''}`}
        onClick={() => setSelectedSeat(seat)}
        aria-pressed={isSelected}
        aria-label={`Место ${seat}: ${name}${isAssigned ? '. Ваше место' : ''}`}
        data-seat={seat}
      >
        <span className="seat__name">{name}</span>
        <span className="seat__chair" aria-hidden="true">
          {isAssigned && <span className="seat__dot" />}
          {seat}
        </span>
      </button>
    )
  }

  return (
    <div className="seating">
      {assignedSeats.length > 0 && (
        <div className="seating__personal" role="status">
          <Heart size={18} strokeWidth={1.5} aria-hidden="true" />
          <p>
            {guestNames.map((name, index) => (
              <span key={name}>
                {index > 0 && <span className="seating__separator"> · </span>}
                <strong>{name}</strong> — место №{assignedSeats[index]}
              </span>
            ))}
          </p>
        </div>
      )}

      <div className="seating__legend" aria-label="Обозначения схемы">
        <span><i className="legend__chair legend__chair--yours" /> ваше место</span>
        <span><i className="legend__chair legend__chair--selected" /> выбрано</span>
        <span><i className="legend__chair" /> другие гости</span>
      </div>

      <div className="seating__chart" aria-label={`Т-образная рассадка на ${totalSeats} ${pluralGuests(totalSeats)}`}>
        <div className="couple-table">
          <div className="couple-table__seats">
            <div className="couple-seat"><span>{wedding.bride}</span><i>А</i></div>
            <div className="couple-seat"><span>{wedding.groom}</span><i>П</i></div>
          </div>
          <div className="couple-table__top">
            <Heart size={19} strokeWidth={1.2} aria-hidden="true" />
            <span>молодожёны</span>
          </div>
        </div>

        <div className="main-table">
          <div className="main-table__side" style={{ gridTemplateRows: `repeat(${leftSeats.length}, minmax(48px, auto))` }}>
            {leftSeats.map((seat) => renderSeat(seat, 'left'))}
          </div>
          <div className="main-table__top">
            <span>{totalSeats} {pluralGuests(totalSeats)}</span>
            <i />
            <span>один большой стол</span>
          </div>
          <div className="main-table__side" style={{ gridTemplateRows: `repeat(${rightSeats.length}, minmax(48px, auto))` }}>
            {rightSeats.map((seat) => renderSeat(seat, 'right'))}
          </div>
        </div>
      </div>

      <div className="seating__detail" aria-live="polite">
        <MapPin size={17} strokeWidth={1.5} aria-hidden="true" />
        {selectedSeat ? (
          <p>Место №{selectedSeat} — <strong>{guestBySeat.get(selectedSeat)}</strong></p>
        ) : (
          <p>Нажмите на номер места, чтобы увидеть имя гостя.</p>
        )}
      </div>
    </div>
  )
}
