import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { isValidLocale } from '@/lib/i18n'
import { getTranslation } from '@/lib/translations/server'
import { getCars } from '@/lib/data/cars'
import { pickMode, supportsMode } from '@/lib/rentals/availability.mjs'
import FilterChips from '@/components/ui/FilterChips'
import CarCard from '@/components/rentals/CarCard'
import CarSearchRail from '@/components/rentals/CarSearchRail'
import { pageAlternates } from '@/lib/seo'

interface Props {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isValidLocale(locale)) return {}
  const t = (await getTranslation(locale)).rentACar
  return {
    title: t.meta_title,
    description: t.meta_description,
    alternates: pageAlternates(locale, '/rent-a-car'),
  }
}

function one(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v
}

const typeValues = ['suv', 'van', 'furgon', 'sedan']

export default async function RentACarPage({ params, searchParams }: Props) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const sp = await searchParams
  const t = (await getTranslation(locale)).rentACar

  const type = one(sp.type)
  const pickupDate = one(sp.pickupDate)
  const returnDate = one(sp.returnDate)
  const allCars = await getCars({})
  const mode = pickMode(one(sp.mode), allCars)
  const cars = allCars.filter((c) => (!type || c.type === type) && supportsMode(c, mode))

  const base = `/${locale}/rent-a-car`
  const qs = (overrides: Record<string, string | undefined>) => {
    const params = new URLSearchParams()
    const merged = { type, mode, pickupDate, returnDate, ...overrides }
    Object.entries(merged).forEach(([k, v]) => v && params.set(k, v))
    const s = params.toString()
    return s ? `${base}?${s}` : base
  }

  const typeChips = t.type_chips.map((label, i) => ({ label, value: typeValues[i] }))

  return (
    <>
      <section className="relative h-[320px]">
        <Image src="/images/car-rental-hero.jpg" alt="4x4 vehicle in the Mongolian steppe" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/45 to-ink/10" />
        <div className="relative z-10 h-full flex flex-col justify-center container mx-auto px-6 sm:px-14 max-w-lg">
          <p className="text-cream/85 text-xs font-semibold tracking-[0.24em] uppercase">{t.hero_eyebrow}</p>
          <h1 className="text-cream text-5xl mt-4">
            {t.hero_heading_prefix} <span className="italic font-normal">{t.hero_heading_italic}</span>
          </h1>
          <p className="text-cream/85 mt-4">{t.hero_subtext}</p>
        </div>
      </section>

      {/* SEARCH RAIL */}
      <div className="container mx-auto px-6 sm:px-14 -mt-9 relative z-10">
        <div className="bg-white rounded-md shadow-[0_20px_44px_rgba(30,27,22,0.14)] p-5 flex flex-wrap items-end gap-5">
          <CarSearchRail basePath={base} />
          <div className="flex border border-input-border rounded-sm overflow-hidden">
            {allCars.some((c) => supportsMode(c, 'with-driver')) && (
            <Link href={qs({ mode: 'with-driver' })} className={`px-4 py-2.5 text-xs font-semibold tracking-wide ${mode === 'with-driver' ? 'bg-ink text-cream' : 'text-brown'}`}>
              {t.with_driver}
            </Link>
            )}
            {allCars.some((c) => supportsMode(c, 'self-drive')) && (
            <Link href={qs({ mode: 'self-drive' })} className={`px-4 py-2.5 text-xs font-semibold tracking-wide ${mode === 'self-drive' ? 'bg-ink text-cream' : 'text-brown'}`}>
              {t.self_drive}
            </Link>
            )}
          </div>
        </div>
      </div>

      {/* FILTERS */}
      <div className="container mx-auto px-6 sm:px-14 pt-8">
        <FilterChips
          chips={[
            { label: t.all_vehicles, href: base, active: !type },
            ...typeChips.map((c) => ({ label: c.label, href: qs({ type: type === c.value ? undefined : c.value }), active: type === c.value })),
          ]}
        />
      </div>

      {/* FLEET GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 container mx-auto px-6 sm:px-14 py-8">
        {cars.map((car) => (
          <CarCard key={car.slug} car={car} mode={mode} pickupDate={pickupDate} returnDate={returnDate} />
        ))}

        <article className="rounded-md bg-ink text-cream flex flex-col items-center justify-center text-center p-8 shadow-[0_10px_26px_rgba(30,27,22,0.12)]">
          <div className="w-11 h-11 rounded-full border border-cream/50 flex items-center justify-center mb-3.5">✦</div>
          <div className="font-display text-2xl">{t.need_fleet_heading}</div>
          <p className="text-sm text-cream/65 mt-2 mb-4">{t.need_fleet_text}</p>
          <Link href={`/${locale}/contact`} className="border border-cream/50 rounded-sm px-5 py-2.5 text-xs font-semibold tracking-widest uppercase">
            {t.ask_us}
          </Link>
        </article>
      </div>

      {/* INSURANCE STRIP */}
      <div className="bg-olive text-cream container mx-auto px-6 sm:px-14 py-8 flex flex-wrap gap-8 items-center justify-center">
        <div className="flex items-center gap-2.5 text-sm font-medium"><span>✓</span> {t.insurance_note}</div>
        <div className="flex items-center gap-2.5 text-sm font-medium"><span>✓</span> {t.roadside_note}</div>
        <div className="flex items-center gap-2.5 text-sm font-medium"><span>✓</span> {t.camping_note}</div>
      </div>
    </>
  )
}
