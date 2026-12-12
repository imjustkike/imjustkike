type Profile = Readonly<{
  name: string
  role: string
  introduction: string
  technologies: readonly string[]
}>

export const profile = {
  name: 'Kike García',
  role: 'Full-stack & cloud developer',
  introduction:
    'I build web applications from the first React component to the services that run them on Google Cloud.',
  technologies: ['React', 'TypeScript', 'Node.js', 'Google Cloud'],
} as const satisfies Profile
