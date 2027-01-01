export const guides = [
  {
    id: 'ai-stack-2027', title: 'My AI Tool Stack for 2027', pages: 12,
    summary: 'My daily drivers, local AI experiments and the subscriptions I kept or cancelled.'
  },
  {
    id: 'cheatsheet', title: 'My Practical AI Cheatsheet for Builders', pages: 3,
    summary: 'Quick workflows for coding, research and content creation.'
  },
  {
    id: 'stack', title: 'My AI Powered Tech Stack', pages: 9,
    summary: 'The original edition, for a look at how my setup has changed.'
  }
] as const

export type GuideId = (typeof guides)[number]['id']
