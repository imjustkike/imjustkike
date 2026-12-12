import type { Theme } from '@shared/themes/registry'
import locales from './locales.json'

export type Locale = keyof typeof locales
export const languages = Object.keys(locales) as Locale[]
export { locales }

export interface Messages {
  language: string
  theme: string
  themes: Record<Theme, string>
  nav: {
    sections: string
    work: string
    about: string
    stack: string
    contact: string
    skip: string
  }
  profile: {
    role: string
    introduction: string
    explore: string
    location: string
    about: string
    story: string
    technologies: string
    interfaces: string
    services: string
    languages: string
  }
  work: {
    title: string
    rides: string
    construction: string
    cloud: string
    ride_detail: string
    pm_detail: string
    fix_detail: string
    visit: string
  }
  contact: {
    action: string
    copy: string
    copied: string
    failed: string
    social: string
    back: string
    prompt: string
  }
}

export const messages = {
  en: {
    language: 'Language',
    theme: 'Theme',
    themes: { system: 'System', light: 'Light', dark: 'Dark', forest: 'Forest' },
    nav: {
      sections: 'Main navigation',
      work: 'Work',
      about: 'About',
      stack: 'Stack',
      contact: 'Contact',
      skip: 'Skip to content',
    },
    profile: {
      role: 'Full-stack software engineer',
      introduction: 'I build web and mobile apps, from the first screen to the services behind it.',
      explore: 'Explore my work',
      location: 'Madrid, Spain',
      about: 'I started with packaging.',
      story:
        'Before writing code, I designed food packaging in Venezuela. I learned to decide what someone should see first. Today I ask the same question when a driver has seconds to choose a ride. I moved from graphic design to freelance web work, studied full-stack development at SoyHenry and joined Ride Now Taxis in 2023.',
      technologies: 'My stack',
      interfaces: 'Web, mobile & desktop',
      services: 'Services & data',
      languages: 'Languages',
    },
    work: {
      title: 'Selected work',
      rides: 'Mobility',
      construction: 'Construction',
      cloud: 'Cloud services',
      ride_detail:
        'I built and launched a ride-hailing app in Venezuela and its operations CRM. I connected riders and drivers through maps and notifications, wrote trip logic in Cloud Functions and integrated payments with local banks.',
      pm_detail:
        'I built features that connect project managers at their desks with crews on site. The web, desktop and mobile apps help both sides coordinate renovation and construction projects.',
      fix_detail:
        'I developed app features backed by Firebase, connecting the interface to cloud services.',
      visit: 'Visit RideNow',
    },
    contact: {
      action: 'Let’s talk',
      prompt: 'What are you building?',
      back: 'Back to top',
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
    nav: {
      sections: 'Navegación principal',
      work: 'Proyectos',
      about: 'Sobre mí',
      stack: 'Stack',
      contact: 'Contacto',
      skip: 'Saltar al contenido',
    },
    profile: {
      role: 'Desarrollador full stack',
      introduction:
        'Creo aplicaciones web y móviles, desde la primera pantalla hasta los servicios que la hacen funcionar.',
      explore: 'Ver mis proyectos',
      location: 'Madrid, España',
      about: 'Empecé diseñando envases.',
      story:
        'Antes de escribir código, diseñaba envases de alimentos en Venezuela. Allí aprendí a decidir qué debía ver primero una persona. Hoy me hago la misma pregunta cuando un conductor tiene segundos para elegir un viaje. Del diseño gráfico pasé a la web como freelance, me formé en desarrollo full stack en SoyHenry y en 2023 me incorporé a Ride Now Taxis.',
      technologies: 'Mi stack',
      interfaces: 'Web, móvil y escritorio',
      services: 'Servicios y datos',
      languages: 'Lenguajes',
    },
    work: {
      title: 'Proyectos',
      rides: 'Movilidad',
      construction: 'Construcción',
      cloud: 'Servicios en la nube',
      ride_detail:
        'Desarrollé y lancé una app de viajes en Venezuela y su CRM de operaciones. Conecté a pasajeros y conductores con mapas y notificaciones, implementé la lógica de viajes en Cloud Functions e integré pagos con bancos locales.',
      pm_detail:
        'Desarrollé funciones para conectar a los responsables de proyecto en la oficina con los equipos en obra. Las aplicaciones web, de escritorio y móviles les permiten coordinar reformas y proyectos de construcción.',
      fix_detail:
        'Desarrollé funciones de la aplicación con Firebase y conecté la interfaz con servicios en la nube.',
      visit: 'Visitar RideNow',
    },
    contact: {
      action: 'Hablemos',
      prompt: '¿Qué estás construyendo?',
      back: 'Volver arriba',
      copy: 'Copiar correo electrónico',
      copied: '¡Copiado!',
      failed: 'Selecciona el correo para copiarlo manualmente.',
      social: 'Redes sociales',
    },
  },
} satisfies Record<Locale, Messages>
