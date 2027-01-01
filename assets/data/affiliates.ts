export type AffiliateOffer = {
  id: string
  title: string
  description: string
  url: `https://${string}`
  disclosure: string
  approved: boolean
  expires?: string // ISO timestamp with time zone
}

// Only add verified public partner links. Never use an account or dashboard URL.
const offers: AffiliateOffer[] = []

export function activeAffiliates(now: number) {
  return offers.filter(offer => offer.approved && offer.disclosure.trim() &&
    /^https:\/\//.test(offer.url) && (!offer.expires || Date.parse(offer.expires) > now))
}
