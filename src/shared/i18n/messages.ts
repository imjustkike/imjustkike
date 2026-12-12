import type { Theme } from '@shared/themes/registry'
import locales from './locales.json'

export type Locale = keyof typeof locales
export const languages = Object.keys(locales) as Locale[]
export { locales }

export interface Messages {
  pages: {
    results: string
    work_intro: string
    read: string
    all: string
    next: string
    challenge: string
    approach: string
    screens: string
    about_intro: string
    focus: string
    about_detail: string
    stack_intro: string
    languages: string
    interfaces: string
    services: string
    contact_intro: string
    email: string
    place: string
    more_about: string
    more_stack: string
    cases: Record<
      'ridenow' | 'pm' | 'quikfixs',
      { challenge: string; approach: string; result?: string }
    >
  }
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
    pages: {
      results: 'Results',
      work_intro: 'Three projects spanning mobility, construction and cloud services.',
      read: 'View project',
      all: 'All projects',
      next: 'Next project',
      challenge: 'The challenge',
      approach: 'How I tackled it',
      screens: 'Product screens',
      about_intro: 'From food packaging in Venezuela to software in Madrid.',
      focus: 'What I look for',
      about_detail:
        'I start with the decision a person needs to make. For a driver, that might mean comparing the distance to the pickup with the length of the trip. I put those details together so the driver can weigh both at a glance.',
      stack_intro: 'How I build a product, from the interface to the data behind it.',
      languages:
        'I use TypeScript to describe the data shared by the app and its services, including the states a trip can move through.',
      interfaces:
        'I build web interfaces with React, mobile apps with React Native and Expo, and desktop tools with Tauri.',
      services:
        'I use Cloud Functions for trip logic and Firebase for live updates. For relational data, I work with PostgreSQL.',
      contact_intro: 'Tell me what you’re building, who it’s for and where you need a hand.',
      email: 'Email me',
      place: 'Based in',
      more_about: 'More about me',
      more_stack: 'Explore my stack',
      cases: {
        ridenow: {
          result: '',
          challenge:
            'A rider needs a precise pickup point. A driver needs to judge a request in seconds, even with patchy coverage.',
          approach:
            'I let riders position the pickup by moving the map. Drivers can compare requests and keep the active trip on their phone if the connection drops.',
        },
        pm: {
          result: '',
          challenge:
            'Project managers work at a desk while crews move between job sites. Each team needs access to the project from a different device.',
          approach:
            'I worked on the web and desktop tools for the office and the mobile experience for crews on site.',
        },
        quikfixs: {
          result: '',
          challenge:
            'The app needed to display information managed in the cloud and send changes back from the interface.',
          approach:
            'I connected the app’s screens to Firebase so the interface could read and update data through the same service.',
        },
      },
    },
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
    pages: {
      results: 'Resultados',
      work_intro: 'Tres proyectos de movilidad, construcción y servicios en la nube.',
      read: 'Ver proyecto',
      all: 'Todos los proyectos',
      next: 'Siguiente proyecto',
      challenge: 'El reto',
      approach: 'Cómo lo abordé',
      screens: 'Pantallas del producto',
      about_intro: 'Del diseño de envases en Venezuela al desarrollo de software en Madrid.',
      focus: 'En qué me fijo',
      about_detail:
        'Empiezo por la decisión que tiene que tomar la persona. Un conductor, por ejemplo, compara la distancia hasta el pasajero con la del viaje. Por eso reúno esos dos datos para que pueda decidir de un vistazo.',
      stack_intro:
        'Cómo construyo un producto, desde la interfaz hasta los datos que la sostienen.',
      languages:
        'Uso TypeScript para describir los datos que comparten la aplicación y sus servicios, como los estados por los que pasa un viaje.',
      interfaces:
        'Desarrollo interfaces web con React, aplicaciones móviles con React Native y Expo y herramientas de escritorio con Tauri.',
      services:
        'Uso Cloud Functions para la lógica de los viajes y Firebase para las actualizaciones en tiempo real. Para datos relacionales trabajo con PostgreSQL.',
      contact_intro: 'Cuéntame qué estás construyendo, para quién y en qué necesitas ayuda.',
      email: 'Escríbeme',
      place: 'Trabajo desde',
      more_about: 'Más sobre mí',
      more_stack: 'Ver mis herramientas',
      cases: {
        ridenow: {
          result: '',
          challenge:
            'El pasajero necesita indicar el punto de recogida con precisión. El conductor tiene segundos para valorar la solicitud, incluso con poca cobertura.',
          approach:
            'El pasajero puede ajustar la recogida moviendo el mapa. El conductor puede comparar solicitudes y conservar el viaje activo en el teléfono si se queda sin conexión.',
        },
        pm: {
          result: '',
          challenge:
            'Los responsables coordinan los proyectos desde la oficina y los equipos se desplazan entre obras. Cada grupo necesita consultar el proyecto desde un dispositivo distinto.',
          approach:
            'Trabajé en las herramientas web y de escritorio para la oficina y en la experiencia móvil para los equipos en obra.',
        },
        quikfixs: {
          result: '',
          challenge:
            'La aplicación necesitaba mostrar información gestionada en la nube y enviar cambios desde la interfaz.',
          approach:
            'Conecté las pantallas con Firebase para que la interfaz pudiera consultar y actualizar datos a través del mismo servicio.',
        },
      },
    },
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
