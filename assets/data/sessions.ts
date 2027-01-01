// Public package pages open the selected call directly.
type SessionOption = {
  id: 'early-15' | 'career-30' | 'brain-30' | 'brain-60' | 'adoption-60'
  minutes: number
  eur: number
  highlights: string[]
  bookingUrl: `https://www.prolena.io/acekyd/package/${string}`
}

export const sessions: { title: string, options: SessionOption[] }[] = [
  {
    title: 'Early Career Q&A',
    options: [
      {
        id: 'early-15', minutes: 15, eur: 30,
        bookingUrl: 'https://www.prolena.io/acekyd/package/early-career-q-a-cmydggk21000r0vpd9n06xfqc',
        highlights: [
          'Answers to questions about starting in tech',
          'Guidance on skills and first projects',
          'Suggestions for next steps'
        ]
      }
    ]
  },
  {
    title: 'Career Strategy & Advice',
    options: [
      {
        id: 'career-30', minutes: 30, eur: 60,
        bookingUrl: 'https://www.prolena.io/acekyd/package/career-strategy-advice-cmydgh9ut000u0vpd25u1ntzw',
        highlights: [
          'Career paths and progression in tech',
          'Feedback on a CV, portfolio or personal brand',
          'Advice on job searches, interviews or promotions'
        ]
      }
    ]
  },
  {
    title: 'Pick My Brain',
    options: [
      {
        id: 'brain-30', minutes: 30, eur: 100,
        bookingUrl: 'https://www.prolena.io/acekyd/package/pick-my-brain-30-minutes-cmydghix7000x0vpdhavmer1y',
        highlights: [
          'A second opinion on an idea or decision',
          'Practical advice on products, content or community',
          'Suggestions on what to try next'
        ]
      },
      {
        id: 'brain-60', minutes: 60, eur: 180,
        bookingUrl: 'https://www.prolena.io/acekyd/package/pick-my-brain-60-minutes-cmydghwuh00100vpd54happir',
        highlights: [
          'An in-depth discussion of ideas or strategy',
          'Live feedback on a product, demo or content plan',
          'Help setting priorities and planning next steps'
        ]
      }
    ]
  },
  {
    title: 'AI Adoption Strategy',
    options: [
      {
        id: 'adoption-60', minutes: 60, eur: 250,
        bookingUrl: 'https://www.prolena.io/acekyd/package/ai-adoption-strategy-cmydgi3ar00130vpdjkozw80e',
        highlights: [
          'Where AI could help you or your business',
          'Advice on tools, agents and human oversight',
          'Ways to measure time, cost and quality'
        ]
      }
    ]
  }
]

export type SessionId = SessionOption['id']
