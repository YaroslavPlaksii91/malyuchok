import { NextResponse } from 'next/server'
import { isRateLimited } from '@/lib/rate-limit'
import type { Place } from '@/lib/checkout'

const API_URL = 'https://api.novaposhta.ua/v2.0/json/'
const BRANCH_LIMIT = 50

interface Settlements {
  Addresses: { Present: string; DeliveryCity: string }[]
}

interface Warehouse {
  Ref: string
  Description: string
}

async function request<T>(
  modelName: string,
  calledMethod: string,
  methodProperties: object,
): Promise<T[]> {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      apiKey: process.env.NOVA_POSHTA_API_KEY ?? '',
      modelName,
      calledMethod,
      methodProperties,
    }),
    signal: AbortSignal.timeout(8000),
    next: { revalidate: 3600 },
  })
  const { success, data, errors } = await res.json()
  if (!success) throw new Error(`Nova Poshta: ${errors?.join(', ')}`)
  return data
}

async function findCities(query: string): Promise<Place[]> {
  const [settlements] = await request<Settlements>('Address', 'searchSettlements', {
    CityName: query,
    Limit: 20,
    Page: 1,
  })
  return (settlements?.Addresses ?? []).map(({ Present, DeliveryCity }) => ({
    ref: DeliveryCity,
    label: Present,
  }))
}

/* Big cities have thousands of branches, so they are searched instead of loaded at once */
async function findBranches(cityRef: string, query: string): Promise<Place[]> {
  const search = (filter: object) =>
    request<Warehouse>('AddressGeneral', 'getWarehouses', {
      CityRef: cityRef,
      Limit: BRANCH_LIMIT,
      Page: 1,
      ...filter,
    })
  // A text search for "1" also finds 10 and 21, the exact number has to come first
  const results = await Promise.all([
    ...(/^\d+$/.test(query) ? [search({ WarehouseId: query })] : []),
    search(query ? { FindByString: query } : {}),
  ])
  const branches = new Map(results.flat().map(({ Ref, Description }) => [Ref, Description]))
  return [...branches].map(([ref, label]) => ({ ref, label }))
}

export async function GET(req: Request) {
  if (await isRateLimited(req, 'NOVA_POSHTA_RATE_LIMIT')) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }

  const { searchParams } = new URL(req.url)
  const query = (searchParams.get('q') ?? '').trim().slice(0, 100)
  const cityRef = searchParams.get('city')?.slice(0, 50)

  try {
    return NextResponse.json(await (cityRef ? findBranches(cityRef, query) : findCities(query)))
  } catch (error) {
    console.error('[nova-poshta]', error)
    return NextResponse.json({ error: 'Nova Poshta is unavailable' }, { status: 502 })
  }
}
