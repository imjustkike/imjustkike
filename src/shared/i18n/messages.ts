import type { Theme } from '@shared/themes/registry'
import locales from './locales.json'

export type Locale = keyof typeof locales
export const languages = Object.keys(locales) as Locale[]
export { locales }

export interface Messages {
  language: string
  theme: string
  themes: Record<Theme, string>
  profile: { role: string; introduction: string; technologies: string }
  contact: { action: string; copy: string; copied: string; failed: string; social: string }
}

export const messages = {
  en: {
    language: 'Language',
    theme: 'Theme',
    themes: { system: 'System', light: 'Light', dark: 'Dark', forest: 'Forest' },
    profile: {
      role: 'Full-stack & cloud developer',
      introduction:
        'I build web applications from the first React component to the services that run them on Google Cloud.',
      technologies: 'Technologies',
    },
    contact: {
      action: 'Get in touch',
      copy: 'Copy email address',
      copied: 'Copied!',
      failed: 'Select the address to copy it manually.',
      social: 'Social profiles',
    },
  },
  es: {
    language: 'Idioma',
    theme: 'Tema',
    themes: { system: 'Sistema', light: 'Claro', dark: 'Oscuro', forest: 'Bosque' },
    profile: {
      role: 'Desarrollador full stack y cloud',
      introduction:
        'Desarrollo aplicaciones web, desde el primer componente de React hasta los servicios que las hacen funcionar en Google Cloud.',
      technologies: 'Tecnologías',
    },
    contact: {
      action: 'Contactar',
      copy: 'Copiar correo electrónico',
      copied: '¡Copiado!',
      failed: 'Selecciona el correo para copiarlo manualmente.',
      social: 'Redes sociales',
    },
  },
} satisfies Record<Locale, Messages>
