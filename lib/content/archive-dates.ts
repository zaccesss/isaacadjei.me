export const yearOf = (date: string) => date.slice(0, 4)
export const monthOf = (date: string) => String(Number(date.slice(5, 7)))
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

export function monthChoices(dates: string[], year: string) {
  const counts = months.map(() => 0)
  for (const date of dates) {
    if (!year || yearOf(date) === year) counts[Number(monthOf(date)) - 1]++
  }
  return months.flatMap((label, i) => counts[i] ? [{ value: String(i + 1), label, count: counts[i] }] : [])
}

export const monthName = (date: string) => months[Number(monthOf(date)) - 1] + " " + yearOf(date)
export const writtenDate = (date: string) => Number(date.slice(8, 10)) + " " + monthName(date)
