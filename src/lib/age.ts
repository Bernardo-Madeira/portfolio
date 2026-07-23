const BIRTH_DATE = new Date(2003, 2, 13)

export function getAge(now = new Date()): number {
  let age = now.getFullYear() - BIRTH_DATE.getFullYear()
  const hasHadBirthdayThisYear =
    now.getMonth() > BIRTH_DATE.getMonth() ||
    (now.getMonth() === BIRTH_DATE.getMonth() && now.getDate() >= BIRTH_DATE.getDate())
  if (!hasHadBirthdayThisYear) age -= 1
  return age
}
