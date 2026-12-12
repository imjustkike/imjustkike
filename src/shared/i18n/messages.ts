import type { Theme } from '@shared/themes/registry'
import locales from './locales.json'

export type Locale = keyof typeof locales
export const languages = Object.keys(locales) as Locale[]
export { locales }

export interface Messages {
  landing: {
    seo: string
    services: string
    faq: string
    expertise: readonly (readonly [string, string, string])[]
    questions: readonly (readonly [string, string])[]
  }
  github: {
    calendar: string
    contribution: string
    contributions: string
    inactive: string
    unavailable: string
    title: string
    profile: string
    repos: string
    followers: string
    stars: string
    recent: string
    languages: string
    scope: string
    loading: string
    failed: string
    retry: string
    updated: string
    empty: string
    partial: string
    stale: string
  }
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
    menu: string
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
    replay: string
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
    landing: {
      seo: 'Full-stack developer in Madrid building mobile apps, web platforms and cloud services with React Native, TypeScript and Firebase. Explore RideNow and my other work.',
      services: 'What I build',
      faq: 'Working together',
      expertise: [
        [
          'Mobile apps',
          'I build iOS and Android apps with React Native and Expo. For RideNow, I worked on live pickup locations, driver notifications and keeping a trip available offline.',
          'Explore RideNow',
        ],
        [
          'Web & desktop tools',
          'I design workflows for people working with the same data in different places. At PM Arquitectural, that meant connecting the office with crews on site.',
          'Explore PM Arquitectural',
        ],
        [
          'Cloud services',
          'I connect apps to Firebase and write server-side logic with Node.js and Cloud Functions. That includes processing changes to a trip and updating the people involved.',
          'Explore my stack',
        ],
      ],
      questions: [
        [
          'Can you work on an existing app?',
          'Yes. Send me the platform, the stack and one example of a problem your users encounter. For a performance issue, a screen recording and the device model are useful starting points.',
        ],
        [
          'How do you handle unreliable connections?',
          'I decide which information must remain available on the device and which actions need a server response. In RideNow, drivers can still consult their active trip when they lose coverage.',
        ],
        [
          'What should I include in a project brief?',
          'Tell me who will use the product, the first task they need to complete and any deadline. If you have a prototype or an existing site, include a link.',
        ],
      ],
    },
    github: {
      title: 'On GitHub',
      calendar: 'Contribution history',
      contribution: 'contribution',
      contributions: 'contributions',
      inactive: 'No activity',
      unavailable: 'Could not load the contribution calendar.',
      profile: 'View profile',
      repos: 'Public repositories',
      followers: 'Followers',
      stars: 'Stars received',
      recent: 'Latest pushes',
      languages: 'Primary languages',
      scope:
        'Public repositories I own, excluding forks from the language breakdown and recent pushes.',
      loading: 'Loading public data…',
      failed: 'GitHub is unavailable right now. You can still visit my profile.',
      retry: 'Try again',
      updated: 'Updated',
      empty: 'No public data yet.',
      partial: 'Based on the 100 most recently pushed repositories.',
      stale: 'Showing saved data.',
    },
    pages: {
      results: 'Results',
      work_intro: 'Three projects spanning mobility, construction and cloud services.',
      read: 'View project',
      all: 'All projects',
      next: 'Next project',
      challenge: 'The challenge',
      approach: 'How I tackled it',
      screens: 'Product screens',
      about_intro: 'From graphic design in Venezuela to software in Madrid.',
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
      menu: 'Open or close navigation',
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
      replay: 'Replay portrait animation',
      explore: 'Explore my work',
      location: 'Madrid, Spain',
      about: 'I started as a graphic designer.',
      story:
        'In Venezuela, I designed social media graphics, brand identities and packaging for businesses. I learned to ask what people should see first. That question still guides me when I design a screen for a driver who has seconds to choose a ride. I moved into freelance web development, studied full-stack development at SoyHenry and joined Ride Now Taxis in 2023.',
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
    landing: {
      seo: 'Desarrollador full stack en Madrid. Creo aplicaciones móviles, plataformas web y servicios en la nube con React Native, TypeScript y Firebase. Conoce mis proyectos.',
      services: 'Qué desarrollo',
      faq: 'Trabajemos juntos',
      expertise: [
        [
          'Apps móviles',
          'Desarrollo aplicaciones para iOS y Android con React Native y Expo. En RideNow trabajé en la ubicación de recogida, las notificaciones a conductores y el acceso al viaje sin conexión.',
          'Conocer RideNow',
        ],
        [
          'Web y escritorio',
          'Diseño herramientas para equipos que consultan los mismos datos desde lugares distintos. En PM Arquitectural conecté a la oficina con los equipos en obra.',
          'Conocer PM Arquitectural',
        ],
        [
          'Servicios en la nube',
          'Conecto aplicaciones con Firebase y desarrollo la lógica del servidor con Node.js y Cloud Functions. Por ejemplo, proceso los cambios de un viaje y aviso a los usuarios implicados.',
          'Ver mis herramientas',
        ],
      ],
      questions: [
        [
          '¿Puedes trabajar en una aplicación existente?',
          'Sí. Envíame la plataforma, las tecnologías y un ejemplo del problema que encuentran tus usuarios. Si falla el rendimiento, una grabación de pantalla y el modelo del dispositivo ayudan a empezar.',
        ],
        [
          '¿Cómo resuelves los problemas de conexión?',
          'Defino qué datos deben quedar disponibles en el dispositivo y qué acciones necesitan una respuesta del servidor. En RideNow, los conductores pueden consultar su viaje activo aunque pierdan la cobertura.',
        ],
        [
          '¿Qué necesitas para valorar un proyecto?',
          'Cuéntame quién usará el producto, qué tarea necesita completar primero y si hay una fecha límite. Si tienes un prototipo o una web en funcionamiento, incluye el enlace.',
        ],
      ],
    },
    github: {
      title: 'En GitHub',
      calendar: 'Historial de contribuciones',
      contribution: 'contribución',
      contributions: 'contribuciones',
      inactive: 'Sin actividad',
      unavailable: 'No se pudo cargar el calendario de contribuciones.',
      profile: 'Ver perfil',
      repos: 'Repositorios públicos',
      followers: 'Seguidores',
      stars: 'Estrellas recibidas',
      recent: 'Últimos envíos de código',
      languages: 'Lenguajes principales',
      scope:
        'Repositorios públicos de mi cuenta. Los lenguajes y envíos recientes excluyen las bifurcaciones.',
      loading: 'Cargando datos públicos…',
      failed: 'GitHub no responde en este momento. Puedes consultar mi perfil.',
      retry: 'Reintentar',
      updated: 'Actualizado',
      empty: 'Todavía no hay datos públicos.',
      partial: 'Se muestran los 100 repositorios con envíos más recientes.',
      stale: 'Mostrando datos guardados.',
    },
    pages: {
      results: 'Resultados',
      work_intro: 'Tres proyectos de movilidad, construcción y servicios en la nube.',
      read: 'Ver proyecto',
      all: 'Todos los proyectos',
      next: 'Siguiente proyecto',
      challenge: 'El reto',
      approach: 'Cómo lo abordé',
      screens: 'Pantallas del producto',
      about_intro: 'Del diseño gráfico en Venezuela al desarrollo de software en Madrid.',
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
      menu: 'Abrir o cerrar navegaci\u00f3n',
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
      replay: 'Repetir animación del retrato',
      explore: 'Ver mis proyectos',
      location: 'Madrid, España',
      about: 'Empecé como diseñador gráfico.',
      story:
        'En Venezuela trabajé para empresas creando piezas para redes sociales, identidades corporativas y packaging. Allí aprendí a preguntarme qué debería ver primero una persona. Hoy me hago la misma pregunta al diseñar una pantalla para un conductor que tiene segundos para elegir un viaje. Pasé al desarrollo web como freelance, me formé en desarrollo full stack en SoyHenry y en 2023 me incorporé a Ride Now Taxis.',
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
