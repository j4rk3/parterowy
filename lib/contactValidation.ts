// Walidacja formularza kontaktowego (komunikaty po polsku, konkretne dla pola)

export type ContactForm = {
  name: string
  email: string
  phone: string
  message: string
}

export type FieldErrors = Partial<Record<keyof ContactForm | 'rodo', string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateEmail(value: string): string | undefined {
  const v = value.trim()
  if (!v) return 'Podaj adres e-mail.'
  if (!v.includes('@')) return 'Adres e-mail musi zawierać znak „@”, np. jan@kowalski.pl.'
  if (!EMAIL_RE.test(v))
    return 'Nieprawidłowy adres e-mail. Sprawdź, czy ma postać np. jan@kowalski.pl.'
}

// Zwraca numer w postaci +48 500 600 700 (dla PL) albo +<cyfry> dla innych krajów.
// Bez kierunkowego zakładamy Polskę (+48).
export function normalizePhone(value: string): { phone?: string; error?: string } {
  const raw = value.trim()
  if (!raw) return { error: 'Podaj numer telefonu.' }
  if (/[^\d\s()+.-]/.test(raw))
    return { error: 'Numer telefonu może zawierać tylko cyfry, spacje, myślniki i znak „+”.' }

  let digits = raw.replace(/[\s().-]/g, '')
  if (digits.startsWith('00')) digits = '+' + digits.slice(2)
  // 48XXXXXXXXX bez plusa traktujemy jak +48
  if (/^48\d{9}$/.test(digits)) digits = '+' + digits
  if (digits.indexOf('+') > 0 || (digits.match(/\+/g) ?? []).length > 1)
    return { error: 'Znak „+” może stać tylko na początku numeru, np. +48 500 600 700.' }

  // Polska: +48 i 9 cyfr albo samo 9 cyfr
  if (!digits.startsWith('+') || digits.startsWith('+48')) {
    const national = digits.startsWith('+48') ? digits.slice(3) : digits
    if (national.length < 9)
      return {
        error: `Numer jest za krótki: ma ${national.length} cyfr, a polski numer ma 9 (np. 500 600 700).`,
      }
    if (national.length > 9)
      return {
        error: `Numer jest za długi: ma ${national.length} cyfr, a polski numer ma 9. Numer z innego kraju wpisz z kierunkowym, np. +49…`,
      }
    if (national.startsWith('0'))
      return { error: 'Polski numer nie zaczyna się od 0. Wpisz 9 cyfr, np. 500 600 700.' }
    return {
      phone: `+48 ${national.slice(0, 3)} ${national.slice(3, 6)} ${national.slice(6)}`,
    }
  }

  // Inny kraj: + i 8–15 cyfr (E.164)
  const intl = digits.slice(1)
  if (intl.length < 8 || intl.length > 15)
    return { error: 'Numer zagraniczny powinien mieć od 8 do 15 cyfr razem z kierunkowym kraju.' }
  return { phone: '+' + intl }
}

export function validateContact(form: ContactForm, rodo: boolean): FieldErrors {
  const errors: FieldErrors = {}
  if (!form.name.trim()) errors.name = 'Podaj imię i nazwisko.'
  const email = validateEmail(form.email)
  if (email) errors.email = email
  const phone = normalizePhone(form.phone)
  if (phone.error) errors.phone = phone.error
  if (!rodo) errors.rodo = 'Zaznacz zgodę na przetwarzanie danych (RODO).'
  return errors
}
