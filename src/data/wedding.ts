export type Invitation = {
  slug: string
  names: string[]
  seats: number[]
  address: 'Дорогой' | 'Дорогая' | 'Дорогие'
  greeting: string
}

export type LocationInfo = {
  id: 'registry' | 'restaurant'
  time: string
  kind: string
  name: string
  address: string
  mapQuery: string
  note: string
  isDemo: boolean
  announced: boolean
}

export const wedding = {
  bride: 'Анастасия',
  groom: 'Павел',
  date: new Date(2027, 5, 5, 10, 20, 0),
  dateShort: '05.06.2027',
  dateLong: '5 июня 2027',
  weekday: 'суббота',
}

export const locations: LocationInfo[] = [
  {
    id: 'registry',
    time: '10:20',
    kind: 'Роспись',
    name: 'ЗАГС',
    address: 'Минск, просп. Газеты Правда, 29',
    mapQuery: 'Минск, просп. Газеты Правда, 29',
    note: 'Просьба прийти за 15 минут — начало ровно в 10:20.',
    isDemo: false,
    announced: true,
  },
  {
    id: 'restaurant',
    time: '17:00',
    kind: 'Праздничный ужин',
    name: 'Ресторан',
    address: '',
    mapQuery: '',
    note: 'Место ресторана объявим чуть позже. Встречаемся у входа в 17:00.',
    isDemo: false,
    announced: false,
  },
]

// Одна запись = одно приглашение. В names и seats может быть один или два человека.
export const invitations: Invitation[] = [
  { slug: 'vasiliy-i-anton', names: ['Василий', 'Антон'], seats: [1, 2], address: 'Дорогие', greeting: 'Папа и Антон' },
  { slug: 'maria', names: ['Мария'], seats: [3], address: 'Дорогая', greeting: 'Крестная!' },
  { slug: 'evgeniy-i-kristina', names: ['Евгений', 'Кристина'], seats: [4, 5], address: 'Дорогие', greeting: 'Евгений и Кристина' },
  { slug: 'anna-i-dmitry', names: ['Анна', 'Дмитрий'], seats: [6, 7], address: 'Дорогие', greeting: 'Анна и Дмитрий' },
  { slug: 'sveta', names: ['Светлана'], seats: [8], address: 'Дорогая', greeting: 'Мама' },
  { slug: 'ksenia-i-kirill', names: ['Ксения', 'Кирилл'], seats: [9, 10], address: 'Дорогие', greeting: 'Ксения и Кирилл' },
  { slug: 'melania-i-alexander', names: ['Меланий', 'Александр'], seats: [11, 12], address: 'Дорогие', greeting: 'Мелания и Александр' },
  { slug: 'irina-i-andrey', names: ['Ирина', 'Андрей'], seats: [13, 14], address: 'Дорогие', greeting: 'Мама и Папа' },
  { slug: 'nukolay-i-julia', names: ['Николай', 'Юлия'], seats: [15, 16], address: 'Дорогие', greeting: 'Бабушка и Дедушка' },
  { slug: 'anna-i-olga', names: ['Анна', 'Ольга'], seats: [17, 18], address: 'Дорогие', greeting: 'Анна и Ольга' },
  { slug: 'igor', names: ['Игорь'], seats: [19], address: 'Дорогой', greeting: 'Игорь' },
  { slug: 'galina', names: ['Галина'], seats: [20], address: 'Дорогая', greeting: 'Бабушка' },
]

export const guestBySeat = new Map<number, string>(
  invitations.flatMap((invitation) =>
    invitation.names.map((name, index) => [invitation.seats[index], name] as [number, string]),
  ),
)

export const dressColors = [
  { name: 'Олива', value: '#525834', image: 'images/dress/couple-olive.webp' },
  { name: 'Шоколад', value: '#543A2D', image: 'images/dress/couple-chocolate.webp' },
  { name: 'Сливочный', value: '#F2E7B1', image: 'images/dress/couple-cream.webp' },
  { name: 'Голубой', value: '#C8D8E7', image: 'images/dress/couple-blue.webp' },
  { name: 'Пыльная роза', value: '#D5A3A4', image: 'images/dress/couple-rose.webp' },
]
