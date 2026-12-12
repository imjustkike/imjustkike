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
