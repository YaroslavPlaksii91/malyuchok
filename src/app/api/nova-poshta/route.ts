import { NextResponse } from 'next/server'
import { isRateLimited } from '@/lib/rate-limit'

const NP_URL = 'https://api.novaposhta.ua/v2.0/json/'
const API_KEY = process.env.NOVA_POSHTA_API_KEY ?? ''

async function npRequest(body: object) {
  const res = await fetch(NP_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ apiKey: API_KEY, ...body }),
    next: { revalidate: 3600 },
  })
  return res.json()
}

export async function GET(req: Request) {
  if (await isRateLimited(req, 'NOVA_POSHTA_RATE_LIMIT')) {
    return NextResponse.json({ error: 'Забагато запитів. Спробуйте пізніше.' }, { status: 429 })
  }

  const { searchParams } = new URL(req.url)
  const action = searchParams.get('action')

  if (!['cities', 'warehouses'].includes(action ?? '')) {
    return NextResponse.json({ error: 'unknown action' }, { status: 400 })
  }

  try {
    if (action === 'cities') {
      const query = (searchParams.get('q') ?? '').slice(0, 100)
      const data = await npRequest({
        modelName: 'Address',
        calledMethod: 'searchSettlements',
        methodProperties: { CityName: query, Limit: 10, Page: 1 },
      })
      const addresses = data.data?.[0]?.Addresses ?? []
      return NextResponse.json(
        addresses.map((a: { Present: string; DeliveryCity: string; Ref: string }) => ({
          label: a.Present,
          cityRef: a.DeliveryCity,
          ref: a.Ref,
        })),
      )
    }

    if (action === 'warehouses') {
      const cityRef = (searchParams.get('cityRef') ?? '').slice(0, 50)
      const data = await npRequest({
        modelName: 'AddressGeneral',
        calledMethod: 'getWarehouses',
        methodProperties: { CityRef: cityRef, Limit: 100, Page: 1 },
      })
      const warehouses = data.data ?? []
      return NextResponse.json(
        warehouses.map((w: { Description: string; Number: string; Ref: string }) => ({
          label: w.Description,
          number: w.Number,
          ref: w.Ref,
        })),
      )
    }
  } catch {
    return NextResponse.json({ error: 'NP API error' }, { status: 500 })
  }
}
