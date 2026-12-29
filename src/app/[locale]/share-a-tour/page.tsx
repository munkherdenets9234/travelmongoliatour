import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isValidLocale } from '@/lib/i18n'
import { getTranslation } from '@/lib/translations/server'
import { getDepartureWithTour } from '@/lib/data/departures'
import DepartureCalendar from '@/components/tours/DepartureCalendar'
import { pageAlternates } from '@/lib/seo'

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isValidLocale(locale)) return {}
  const t = (await getTranslation(locale)).shareATour
  return {
    title: t.meta_title,
    description: t.meta_description,
    alternates: pageAlternates(locale, '/share-a-tour'),
  }
}

export default async function ShareATourPage({ params }: Props) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()

  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth() + 1

  const items = await getDepartureWithTour(`${year}-${String(month).padStart(2, '0')}`, locale)

  return <DepartureCalendar locale={locale} initialYear={year} initialMonth={month} initialItems={items} />
}
