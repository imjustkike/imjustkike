type Contact = Readonly<{
  email: `${string}@${string}.${string}`
  links: readonly { label: string; url: `https://${string}` }[]
}>

export const contact = {
  email: 'imjustkike@gmail.com',
  links: [
    { label: 'GitHub', url: 'https://github.com/imjustkike' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/imjustkike' },
  ],
} as const satisfies Contact

// Stable ids sent to api/contact.ts, in the same order as the localized topics.
export const topic_ids = ['project', 'app', 'job', 'other'] as const
