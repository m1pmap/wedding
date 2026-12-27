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
  },
  {
    id: 'restaurant',
    time: '17:00',
    kind: 'Праздничный ужин',
    name: 'Ресторан',
    address: 'Минск, ул. Маяковского, 115',
    mapQuery: 'Минск, ул. Маяковского, 115',
    note: 'Встречаемся у входа в ресторан в 17:00.',
    isDemo: false,
  },
]

export const contacts = [
  { name: 'Павел', role: 'жених', phone: '+375293970322', display: '+375 (29) 397-03-22' },
  { name: 'Анастасия', role: 'невеста', phone: '+375296410028', display: '+375 (29) 641-00-28' },
]

// Одна запись = одно приглашение. В names и seats может быть один или два человека.
export const invitations: Invitation[] = [
  { slug: 'anton', names: ['Антон'], seats: [1], address: 'Дорогой', greeting: 'Дорогой Антон!' },
  { slug: 'maria', names: ['Мария'], seats: [2], address: 'Дорогая', greeting: 'Дорогая Крестная!' },
  { slug: 'evgeniy-i-kristina', names: ['Евгений', 'Кристина'], seats: [3, 4], address: 'Дорогие', greeting: 'Дорогие Евгений и Кристина!' },
  { slug: 'anna-i-dmitry', names: ['Анна', 'Дмитрий'], seats: [5, 6], address: 'Дорогие', greeting: 'Дорогие Анна и Дмитрий!' },
  { slug: 'sveta', names: ['Света'], seats: [7], address: 'Дорогая', greeting: 'Дорогая Мама!' },
  { slug: 'vasiliy', names: ['Папа (н)'], seats: [8], address: 'Дорогой', greeting: 'Дорогой Папа!' },
  { slug: 'ksenia-i-kirill', names: ['Ксения', 'Кирилл'], seats: [9, 10], address: 'Дорогие', greeting: 'Дорогие Ксения и Кирилл!' },
  { slug: 'melania-i-alexander', names: ['Меланий', 'Александр'], seats: [11, 12], address: 'Дорогие', greeting: 'Дорогие Мелания и Александр!' },
  { slug: 'irina-i-andrey', names: ['Мама (ж)', 'Папа (ж)'], seats: [13, 14], address: 'Дорогие', greeting: 'Дорогие Мама и Папа!' },
  { slug: 'nukolay-i-julia', names: ['Дедушка (н)', 'Бабушка (н)'], seats: [15, 16], address: 'Дорогие', greeting: 'Дорогой Бабушка и Дедушка!' },
  { slug: 'anna', names: ['Анна'], seats: [17], address: 'Дорогая', greeting: 'Дорогая Анна!' },
  { slug: 'igor', names: ['Игорь'], seats: [18], address: 'Дорогой', greeting: 'Дорогой Игорь!' },
  { slug: 'galina', names: ['Бабушка (ж)'], seats: [19], address: 'Дорогая', greeting: 'Дорогая Бабушка!' },
  { slug: 'olga', names: ['Ольга'], seats: [20], address: 'Дорогая', greeting: 'Дорогой Ольга!' },
]

export const guestBySeat = new Map<number, string>(
  invitations.flatMap((invitation) =>
    invitation.names.map((name, index) => [invitation.seats[index], name] as [number, string]),
  ),
)

export const dressColors = [
  { name: 'Айвори', value: '#F6E6D9', text: '#3C422E' },
  { name: 'Шалфей', value: '#9FCD7A', text: '#3C422E' },
  { name: 'Олива', value: '#3C422E', text: '#FFF4EC' },
  { name: 'Пудровый', value: '#E9C4B4', text: '#3C422E' },
  { name: 'Золотой акцент', value: '#FBD535', text: '#3C422E' },
]
