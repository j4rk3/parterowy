'use client'

import { useState } from 'react'
import MapEmbed from './MapEmbed'
import {
  normalizePhone,
  validateContact,
  type FieldErrors,
} from '@/lib/contactValidation'

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [status, setStatus] = useState<
    'idle' | 'sending' | 'success' | 'error'
  >('idle')
  const [rodo, setRodo] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [serverError, setServerError] = useState('')

  const update = (field: 'name' | 'email' | 'phone' | 'message', value: string) => {
    setForm({ ...form, [field]: value })
    if (errors[field]) setErrors({ ...errors, [field]: undefined })
  }

  const inputClass = (field: keyof FieldErrors) =>
    `border rounded-xl px-4 py-3 text-sm text-gray-900 placeholder:text-gray-300 focus:outline-none transition-colors ${
      errors[field]
        ? 'border-red-400 focus:border-red-500'
        : 'border-gray-200 focus:border-gray-400'
    }`

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault()
    setServerError('')
    const found = validateContact(form, rodo)
    setErrors(found)
    if (Object.values(found).some(Boolean)) {
      setStatus('idle')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch('https://formspree.io/f/mjgqkqpw', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...form,
          email: form.email.trim(),
          phone: normalizePhone(form.phone).phone,
        }),
      })
      if (res.ok) {
        setStatus('success')
        return
      }
      // Formspree zwraca błędy pól, np. { errors: [{ field: 'email', message }] }
      const data = await res.json().catch(() => null)
      const fieldErrors: FieldErrors = {}
      for (const err of data?.errors ?? []) {
        if (err.field === 'email')
          fieldErrors.email = 'Serwer odrzucił ten adres e-mail. Sprawdź, czy jest poprawny.'
        else if (err.field === 'phone')
          fieldErrors.phone = 'Serwer odrzucił ten numer telefonu. Sprawdź, czy jest poprawny.'
      }
      setErrors(fieldErrors)
      setServerError(
        Object.keys(fieldErrors).length
          ? 'Popraw zaznaczone pola i wyślij ponownie.'
          : 'Nie udało się wysłać wiadomości (błąd serwera). Spróbuj ponownie za chwilę lub zadzwoń: 577-282-100.',
      )
      setStatus('error')
    } catch {
      setServerError(
        'Brak połączenia z serwerem. Sprawdź internet i spróbuj ponownie lub zadzwoń: 577-282-100.',
      )
      setStatus('error')
    }
  }

  return (
    <section id="kontakt" className="bg-white py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">
            Kontakt
          </p>
          <h2 className="text-3xl font-medium text-gray-900">
            Skontaktuj się z nami
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Lewa kolumna — formularz */}
          <div className="flex flex-col">
            {status === 'success' ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-16">
                <div className="text-4xl mb-4">✓</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Wiadomość wysłana
                </h3>
                <p className="text-sm text-gray-500">
                  Odezwiemy się najszybciej jak to możliwe.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-4 flex-1">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-gray-500 uppercase tracking-wider">
                      Imię i nazwisko
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      placeholder="Jan Kowalski"
                      aria-invalid={!!errors.name}
                      className={inputClass('name')}
                    />
                    {errors.name && (
                      <p className="text-xs text-red-500">{errors.name}</p>
                    )}
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-gray-500 uppercase tracking-wider">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      placeholder="+48 500 600 700"
                      aria-invalid={!!errors.phone}
                      className={inputClass('phone')}
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-500">{errors.phone}</p>
                    )}
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-gray-500 uppercase tracking-wider">
                    Email
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="jan@kowalski.pl"
                    aria-invalid={!!errors.email}
                    className={inputClass('email')}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-500">{errors.email}</p>
                  )}
                </div>
                <div className="flex flex-col gap-1.5 flex-1">
                  <label className="text-xs text-gray-500 uppercase tracking-wider">
                    Wiadomość
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    placeholder="Interesuje mnie dom parterowy z garażem..."
                    className="border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder:text-gray-300 focus:outline-none focus:border-gray-400 transition-colors resize-none flex-1 min-h-[120px]"
                  />
                </div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rodo}
                    onChange={(e) => {
                      setRodo(e.target.checked)
                      if (errors.rodo) setErrors({ ...errors, rodo: undefined })
                    }}
                    className="mt-0.5 accent-gray-900"
                  />
                  <span className="text-xs text-gray-400 leading-relaxed">
                    Akceptuję{' '}
                    <a
                      href="/rodo"
                      target="_blank"
                      className="underline hover:text-gray-600 transition-colors"
                    >
                      klauzulę informacyjną RODO
                    </a>{' '}
                    i wyrażam zgodę na przetwarzanie moich danych osobowych w
                    celu odpowiedzi na zapytanie.
                  </span>
                </label>
                {errors.rodo && (
                  <p className="text-xs text-red-500 -mt-2">{errors.rodo}</p>
                )}
                <button
                  onClick={handleSubmit}
                  disabled={status === 'sending'}
                  className="bg-gray-900 text-white text-sm px-6 py-3.5 rounded-xl hover:bg-gray-700 transition-colors disabled:opacity-50"
                >
                  {status === 'sending' ? 'Wysyłanie...' : 'Wyślij wiadomość'}
                </button>
                {status === 'error' && serverError && (
                  <p className="text-xs text-red-500">{serverError}</p>
                )}
              </div>
            )}
          </div>

          {/* Prawa kolumna — mapa + dane */}
          <div className="flex flex-col gap-4">
            <MapEmbed src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5128!2d18.452868338642503!3d50.002102146055755!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4711504f862db415%3A0x2eebe3a8b4f9b41d!2zUnluZWsgNiwgNDQtMjg2IFdvZHppc8WCYXcgxZpsxIVza2k!5e0!3m2!1spl!2spl!4v1782255082814!5m2!1spl!2spl" />
          </div>
        </div>
      </div>
    </section>
  )
}
