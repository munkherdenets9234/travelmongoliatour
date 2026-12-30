export interface Faq {
  question: string
  answer: string
}
export const GENERAL_FAQ_SLOTS: number
export function tourFaqs(general: Faq[] | null | undefined, own: Faq[] | null | undefined): Faq[]
