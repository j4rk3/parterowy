import { supabase } from '@/lib/supabase'

// Keep-alive dla Supabase (plan Free pauzuje projekt po ~7 dniach bez aktywnosci w bazie).
// Wywolywane raz dziennie przez Vercel Cron (patrz vercel.json).
// Robi prawdziwe zapytanie do tabeli `prices` - samo polaczenie nie liczy sie jako aktywnosc.
//
// Zabezpieczenie: jezeli w Vercel ustawiona jest zmienna CRON_SECRET, Vercel Cron wysyla
// naglowek `Authorization: Bearer <CRON_SECRET>` i tylko takie wywolania sa przepuszczane.
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET
  if (secret && request.headers.get('authorization') !== `Bearer ${secret}`) {
    return Response.json({ ok: false, error: 'unauthorized' }, { status: 401 })
  }

  const { data, error } = await supabase
    .from('prices')
    .select('slug')
    .limit(1)
    .retry(false)
    .abortSignal(AbortSignal.timeout(10000))

  if (error) {
    console.error('[keep-alive] Supabase error:', error.message)
    return Response.json(
      { ok: false, error: error.message, at: new Date().toISOString() },
      { status: 500 }
    )
  }

  return Response.json({
    ok: true,
    rows: data?.length ?? 0,
    at: new Date().toISOString(),
  })
}
