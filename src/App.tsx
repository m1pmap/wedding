import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'
import {
  ArrowDown,
  Camera,
  Church,
  Clock3,
  Heart,
  Menu,
  Navigation,
  Phone,
  Shirt,
  Sparkles,
  UtensilsCrossed,
  X,
} from 'lucide-react'
import { BotanicalBranch, FineDivider, LaceBand, LaceMedallion, MapSketch } from './components/Ornaments'
import { SeatingChart } from './components/SeatingChart'
import { contacts, dressColors, locations, wedding } from './data/wedding'
import { useCountdown } from './hooks/useCountdown'
import { useGuestInvitation } from './hooks/useGuestInvitation'
import './App.css'

const navigation = [
  { id: 'date', label: 'Дата' },
  { id: 'plan', label: 'План дня' },
  { id: 'places', label: 'Адреса' },
  { id: 'dress', label: 'Дресс-код' },
  { id: 'seating', label: 'Рассадка' },
]

const schedule = [
  {
    time: '10:20',
    title: 'Роспись',
    text: 'Роспись пройдёт в ЗАГСе. Лучше прийти на 15 минут раньше, чтобы спокойно занять места.',
    icon: Heart,
  },
  {
    time: '11:30',
    title: 'Венчание',
    text: 'После росписи отправимся на венчание. Начало в 11:30.',
    icon: Church,
  },
  {
    time: 'до 15:00',
    title: 'Прогулка и фотосессия',
    text: 'После венчания будет прогулка и съёмка с фотографом. Закончим примерно в 15:00.',
    icon: Camera,
  },
  {
    time: '17:00',
    title: 'Встреча у ресторана',
    text: 'В 17:00 ждём вас у ресторана на улице Маяковского. Дальше — ужин, разговоры и танцы.',
    icon: UtensilsCrossed,
  },
]

function pad(value: number) {
  return String(value).padStart(2, '0')
}

function openYandexMaps(event: MouseEvent<HTMLAnchorElement>, query: string) {
  const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
  if (!isMobile) return

  event.preventDefault()
  const encodedQuery = encodeURIComponent(query)
  const webUrl = `https://yandex.ru/maps/?text=${encodedQuery}`
  const appUrl = `yandexmaps://maps.yandex.ru/?text=${encodedQuery}`
  let appOpened = false

  const onVisibilityChange = () => {
    if (document.hidden) appOpened = true
  }

  document.addEventListener('visibilitychange', onVisibilityChange)
  window.location.href = appUrl

  window.setTimeout(() => {
    document.removeEventListener('visibilitychange', onVisibilityChange)
    if (!appOpened && !document.hidden) window.location.href = webUrl
  }, 1400)
}

function App() {
  const { invitation, attempted, assignedSeats } = useGuestInvitation()
  const countdown = useCountdown()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const invitationKey = invitation?.slug || ''
  const [guestIntroState, setGuestIntroState] = useState({
    key: invitationKey,
    visible: Boolean(invitation),
    closing: false,
    done: false,
  })
  if (guestIntroState.key !== invitationKey) {
    setGuestIntroState({ key: invitationKey, visible: Boolean(invitation), closing: false, done: false })
  }
  const guestIntroVisible = Boolean(invitation) && guestIntroState.visible && window.scrollY < 8
  const guestIntroClosing = guestIntroState.closing
  const guestIntroDone = guestIntroState.done
  const revealInvitation = useCallback(() => {
    if (guestIntroClosing) return
    setGuestIntroState((current) => ({ ...current, closing: true }))
    window.setTimeout(() => {
      setGuestIntroState((current) => ({ ...current, visible: false, closing: false, done: true }))
    }, 640)
  }, [guestIntroClosing])
  const introRef = useRef<HTMLDivElement | null>(null)
  const touchStartY = useRef(0)

  useEffect(() => {
    if (!guestIntroVisible || guestIntroClosing) return undefined
    const element = introRef.current
    if (!element) return undefined

    const onWheel = (event: WheelEvent) => {
      if (event.deltaY > 0) {
        event.preventDefault()
        revealInvitation()
      }
    }
    const onTouchStart = (event: TouchEvent) => {
      touchStartY.current = event.touches[0]?.clientY ?? 0
    }
    const onTouchMove = (event: TouchEvent) => {
      const delta = touchStartY.current - (event.touches[0]?.clientY ?? touchStartY.current)
      if (delta > 18) revealInvitation()
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (['ArrowDown', 'PageDown', 'Space'].includes(event.code)) {
        event.preventDefault()
        revealInvitation()
      }
    }

    element.addEventListener('wheel', onWheel, { passive: false })
    element.addEventListener('touchstart', onTouchStart, { passive: true })
    element.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    return () => {
      element.removeEventListener('wheel', onWheel)
      element.removeEventListener('touchstart', onTouchStart)
      element.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [guestIntroVisible, guestIntroClosing, revealInvitation])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  const scrollToSection = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setMenuOpen(false)
  }

  const guestIntroShellClass = guestIntroVisible
    ? `site-shell--guest-intro ${guestIntroClosing ? 'site-shell--guest-intro-closing' : ''}`
    : guestIntroDone ? 'site-shell--guest-intro-done' : ''

  return (
    <div className={`site-shell ${guestIntroShellClass}`} id="top">
      {!guestIntroVisible && <a className="skip-link" href="#main">К содержанию</a>}
      <header className={`site-header ${scrolled || menuOpen ? 'site-header--paper' : ''} ${guestIntroVisible ? (guestIntroClosing ? 'site-header--reveal' : 'site-header--hidden') : ''}`}>
        <a className="monogram" href="#top" onClick={(event) => scrollToSection(event, 'top')} aria-label="В начало приглашения">AP</a>
        <nav className="desktop-nav" aria-label="Навигация по приглашению">
          {navigation.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={(event) => scrollToSection(event, item.id)}>{item.label}</a>
          ))}
        </nav>
        <a className="header-rsvp" href="#contacts" onClick={(event) => scrollToSection(event, 'contacts')}>Контакты</a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Мобильная навигация">
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={(event) => scrollToSection(event, item.id)}>{item.label}</a>
            ))}
            <a href="#contacts" onClick={(event) => scrollToSection(event, 'contacts')}>Позвонить нам</a>
          </nav>
        )}
      </header>

      {guestIntroVisible && invitation && (
        <div ref={introRef} className="guest-intro" aria-label="Персональное приветствие" aria-hidden={guestIntroClosing}>
          <LaceBand className="guest-intro__decor guest-intro__lace guest-intro__lace--top" />
          <LaceBand className="guest-intro__decor guest-intro__lace guest-intro__lace--bottom" />
          <BotanicalBranch className="guest-intro__decor guest-intro__branch guest-intro__branch--left" />
          <BotanicalBranch className="guest-intro__decor guest-intro__branch guest-intro__branch--right" flip />
          <div className="guest-intro__message">
            <p className="guest-intro__address">{invitation.address}</p>
            <p className="guest-intro__names">{invitation.names.join(' и ')}</p>
            <p className="guest-intro__invite">Приглашаем вас на свадьбу</p>
          </div>
        </div>
      )}

      <main id="main" inert={guestIntroVisible}>
        <section className="hero" id="couple" aria-labelledby="hero-title">
          <LaceBand className="hero__lace hero__lace--top" />
          <div className="hero__content">
            <div className="hero__name-wrap">
              <LaceMedallion className="hero__medallion hero__enter hero__enter--2" />
              <h1 id="hero-title" className="hero__names">
                <span className="hero__name hero__name--first hero__enter hero__enter--3">Анастасия</span>
                <span className="hero__ampersand hero__enter hero__enter--4">&</span>
                <span className="hero__name hero__name--second hero__enter hero__enter--4">Павел</span>
              </h1>
            </div>
            {attempted && !invitation && (
              <p className="hero__unknown" role="status">Не удалось распознать именную ссылку. Показываем общее приглашение — проверьте адрес из сообщения пары.</p>
            )}
            <div className="hero__date hero__enter hero__enter--5" aria-label="5 июня 2027, суббота">
              <span>05</span><i /><span>06</span><i /><span>2027</span>
            </div>
            <p className="hero__weekday hero__enter hero__enter--5">{wedding.weekday}</p>
            <a className="hero__cta hero__enter hero__enter--5" href="#date" onClick={(event) => scrollToSection(event, 'date')}>
              Подробнее <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
          <BotanicalBranch className="hero__branch hero__branch--left" />
          <BotanicalBranch className="hero__branch hero__branch--right" flip />
          <LaceBand className="hero__lace hero__lace--bottom" />
        </section>

        <section className="section date-section" id="date">
          <div className="section__inner date-layout" data-reveal>
            <div className="date-layout__copy">
              <p>Мы будем рады видеть вас рядом в этот день. Пожалуйста, сообщите о своём решении по телефону — наши контакты внизу страницы.</p>
            </div>
            <div className="countdown-wrap">
              <p className="countdown-wrap__label">До свадьбы осталось</p>
              {countdown.difference > 0 ? (
                <div className="countdown" aria-live="off">
                  {[
                    { value: countdown.days, label: 'дней' },
                    { value: countdown.hours, label: 'часов' },
                    { value: countdown.minutes, label: 'минут' },
                    { value: countdown.seconds, label: 'секунд' },
                  ].map((item) => (
                    <div className="countdown__unit" key={item.label}>
                      <strong>{item.label === 'дней' ? item.value : pad(item.value)}</strong>
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="countdown__arrived">Этот день наступил!</p>
              )}
              <FineDivider className="countdown-wrap__divider" />
              <div className="date-stamp">
                <span>Июнь</span>
                <strong>05</strong>
                <span>2027 · {wedding.weekday}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section schedule-section" id="plan">
          <BotanicalBranch className="section-branch section-branch--plan" />
          <div className="section__inner">
            <div className="section-heading" data-reveal>
              <h2 className="module-title">План дня</h2>
            </div>
            <div className="timeline">
              <svg className="timeline__line" viewBox="0 0 120 800" preserveAspectRatio="none" aria-hidden="true">
                <path pathLength="1" d="M62 0C-4 91 120 139 61 231S-3 371 66 451s-43 177-2 232S61 749 57 800" />
              </svg>
              {schedule.map((item, index) => {
                const Icon = item.icon
                return (
                  <article
                    className={`timeline__item ${index % 2 ? 'timeline__item--right' : ''}`}
                    key={item.time}
                    data-reveal
                    style={{ transitionDelay: `${index * 70}ms` }}
                  >
                    <div className="timeline__icon"><Icon size={23} strokeWidth={1.25} aria-hidden="true" /></div>
                    <p className="timeline__time">{item.time}</p>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="section places-section" id="places">
          <div className="section__inner">
            <div className="section-heading section-heading--split" data-reveal>
              <h2 className="module-title">Адреса</h2>
              <p>Нажмите на карту. На телефоне откроется приложение Яндекс Карт, если оно установлено.</p>
            </div>
            <div className="places-grid">
              {locations.map((location, index) => {
                const mapsUrl = `https://yandex.ru/maps/?text=${encodeURIComponent(location.mapQuery)}`
                const mapClick = (event: MouseEvent<HTMLAnchorElement>) => openYandexMaps(event, location.mapQuery)
                return (
                  <article
                    className={`place place--${location.id}`}
                    key={location.id}
                    data-reveal
                    style={{ transitionDelay: `${index * 90}ms` }}
                  >
                    <div className="place__topline">
                      <span>{location.kind}</span>
                      <strong>{location.time}</strong>
                    </div>
                    <a className="place__map" href={mapsUrl} target="_blank" rel="noreferrer" onClick={mapClick} aria-label={`${location.name}: открыть в Яндекс Картах`}>
                      <MapSketch variant={location.id} />
                    </a>
                    <div className="place__info">
                      <div>
                        <h3>{location.name}</h3>
                        <p>{location.address}</p>
                      </div>
                      <a className="round-link" href={mapsUrl} target="_blank" rel="noreferrer" onClick={mapClick} aria-label={`Построить маршрут: ${location.name}`}>
                        <Navigation size={20} strokeWidth={1.4} aria-hidden="true" />
                      </a>
                    </div>
                    <p className="place__note"><Clock3 size={15} aria-hidden="true" />{location.note}</p>
                    {index === 0 && <BotanicalBranch className="place__branch" />}
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="section dress-section" id="dress">
          <div className="section__inner dress-layout" data-reveal>
            <div className="dress-layout__visual" aria-label="Палитра дресс-кода">
              <div className="dress-layout__rings"><span /><span /></div>
              <Shirt className="dress-layout__icon" size={44} strokeWidth={1} aria-hidden="true" />
              <div className="palette">
                {dressColors.map((color, index) => (
                  <div className={`palette__color palette__color--${index + 1}`} key={color.name} style={{ backgroundColor: color.value, color: color.text }}>
                    <span>{color.name}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="dress-layout__copy">
              <h2 className="module-title">Дресс-код</h2>
              <p>Если захотите поддержать палитру свадьбы, мы будем рады. Но главное — чтобы вам было удобно гулять, обниматься и танцевать.</p>
              <p className="dress-layout__note"><Sparkles size={17} aria-hidden="true" />Белый цвет, пожалуйста, оставьте невесте.</p>
            </div>
          </div>
        </section>

        <section className="section seating-section" id="seating">
          <BotanicalBranch className="section-branch section-branch--seating" flip />
          <div className="section__inner">
            <div className="section-heading" data-reveal>
              <h2 className="module-title">Рассадка</h2>
              <p>{invitation ? 'Ваши места уже отмечены. Нажмите на любой номер, чтобы посмотреть всю рассадку.' : 'Один общий стол на 18 гостей и небольшой отдельный стол для нас двоих.'}</p>
            </div>
            <div data-reveal>
              <SeatingChart key={invitation?.slug || 'general'} assignedSeats={assignedSeats} guestNames={invitation?.names || []} />
            </div>
          </div>
        </section>

        <section className="section contacts-section" id="contacts">
          <div className="section__inner contacts-layout" data-reveal>
            <div className="section-heading">
              <h2 className="module-title">Контакты</h2>
              <p>Чтобы подтвердить присутствие или задать вопрос, позвоните нам. Если не ответим сразу — перезвоним.</p>
            </div>
            <div className="contacts__list">
              {contacts.map((contact) => (
                <a className="contact" href={`tel:${contact.phone}`} key={contact.phone} aria-label={`Позвонить: ${contact.name}, ${contact.display}`}>
                  <Phone size={25} strokeWidth={1.3} aria-hidden="true" />
                  <span className="contact__text">
                    <span className="contact__name">{contact.name} · {contact.role}</span>
                    <strong>{contact.display}</strong>
                  </span>
                  <span className="contact__action">Позвонить</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="closing" aria-label="Завершение приглашения">
          <LaceBand className="closing__lace" />
          <div className="closing__content" data-reveal>
            <Heart size={28} strokeWidth={1} aria-hidden="true" />
            <h2>До встречи!</h2>
            <div className="closing__date">05 · 06 · 2027</div>
          </div>
          <BotanicalBranch className="closing__branch closing__branch--left" />
          <BotanicalBranch className="closing__branch closing__branch--right" flip />
        </section>
      </main>

      <footer className="site-footer" inert={guestIntroVisible}>
        <a href="#top" onClick={(event) => scrollToSection(event, 'top')}>Анастасия и Павел</a>
        <span>5 июня 2027 · Минск</span>
      </footer>
    </div>
  )
}

export default App
