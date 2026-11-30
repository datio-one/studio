export type Company = {
  id: number
  name: string
  city: string
  country: string
}

const cities = [
  'Berlin',
  'Hamburg',
  'Munich',
  'Stuttgart',
  'Frankfurt',
  'Düsseldorf',
  'Karlsruhe',
  'Cologne',
]

export const companies: Company[] = Array.from({ length: 1_000_000 }, (_, index) => ({
  id: index + 1,
  name: `Example Company ${index + 1} GmbH`,
  city: cities[index % cities.length] ?? 'Berlin',
  country: 'Germany',
}))
