import type { Theme } from '@shared/themes/registry'
import locales from './locales.json'

export type Locale = keyof typeof locales
export const languages = Object.keys(locales) as Locale[]
export { locales }

export type SceneText = {
  title: string
  description: string
  states: readonly [string, string, string]
}
type FixScene = 'request' | 'broadcast' | 'acceptance'
type PmScene = 'facade' | 'team' | 'field' | 'collection'
export type ShowcaseStep = Readonly<{
  id: string
  title: string
  text: string
  island: string
  notice: readonly [string, string]
  chip: string
}>

export interface Messages {
  search: Record<
    'work' | 'about' | 'stack' | 'contact' | 'ridenow' | 'pm' | 'quikfixs',
    { title: string; description: string }
  >
  landing: {
    seo: string
    services: string
    faq: string
    expertise: readonly (readonly [string, string, string])[]
    questions: readonly (readonly [string, string])[]
  }
  github: {
    calendar: string
    previous_month: string
    next_month: string
    year_total: string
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
    career: {
      title: string
      intro: string
      jump: string
      stages: Record<
        'design' | 'web' | 'training' | 'projects' | 'rides',
        {
          label: string
          title: string
          text: string
        }
      >
    }
    focus: string
    about_detail: string
    stack_intro: string
    ai: string
    tool_notes: Record<
      | 'typescript'
      | 'javascript'
      | 'react'
      | 'react_native'
      | 'expo'
      | 'tauri'
      | 'node'
      | 'postgres'
      | 'firebase'
      | 'firestore'
      | 'functions'
      | 'antigravity'
      | 'codex'
      | 'claude_code'
      | 'gentle_shell',
      string
    >
    languages: string
    interfaces: string
    services: string
    contact_intro: string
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
    home: string
    shortcuts: string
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
    introduction: readonly [string, string]
    profession: string
    detail: string
    portrait_alt: string
    replay: string
    explore: string
    location: string
    about: string
    story: string
    technologies: string
    ai: string
    interfaces: string
    services: string
    languages: string
  }
  work: {
    title: string
    rides: string
    construction: string
    services: string
    ride_detail: string
    controls: { simulation: string; pause: string; resume: string }
    pm_case: {
      title: string
      visit: string
      private_access: string
      parts: Record<'site' | 'office' | 'mobile', readonly [string, string]>
      stages: Record<PmScene, readonly [string, string]>
      scenes: Record<PmScene, SceneText>
      terms: Record<
        | 'client'
        | 'manager'
        | 'crew'
        | 'project'
        | 'progress'
        | 'balance'
        | 'paid'
        | 'contractor'
        | 'save',
        string
      >
    }
    ride_case: {
      title: string
      scenes: Record<'whatsapp' | 'dispatch' | 'payment' | 'trip', SceneText>
      components: Record<'backend' | 'app' | 'website' | 'crm', string>
      chat: { request: string; question: string; location: string; answer: string }
      receipt: string
      stages: Record<
        'whatsapp' | 'dispatch' | 'payment' | 'trip' | 'support',
        readonly [string, string]
      >
    }
    pm_detail: string
    fix_detail: string
    fix_case: {
      title: string
      visit: string
      store: string
      status: string
      parts: Record<'website' | 'ios' | 'android', readonly [string, string]>
      stages: Record<FixScene, readonly [string, string]>
      scenes: Record<FixScene, SceneText>
      terms: Record<'paint' | 'company' | 'independent' | 'accepted' | 'closed', string>
    }
    visit: string
    preview: string
    showcase: {
      label: string
      title: string
      intro: string
      placeholder: string
      now: string
      projects: Record<'ridenow' | 'pm' | 'quikfixs', readonly ShowcaseStep[]>
    }
  }
  editor: {
    title: string
    topic: string
    topics: readonly [readonly [string, string], ...Array<readonly [string, string]>]
    name: string
    optional: string
    email: string
    message: string
    required: string
    invalid: string
    hint: string
    send: string
    sending: string
    sent: string
    failed: string
    limited: string
    open: string
    copy: string
    copied: string
    fallback: string
    replay: string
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
    search: {
      work: {
        title: 'Web and mobile development projects',
        description:
          'Explore how I built a taxi platform, a construction CRM and an iOS marketplace for local services, from interface design to backend integration.',
      },
      about: {
        title: 'From graphic design to full-stack development',
        description:
          'I’m Kike García, a full-stack developer in Madrid. Follow my path from graphic design in Venezuela to building and maintaining RideNow.',
      },
      stack: {
        title: 'My web and mobile development stack',
        description:
          'See how I use TypeScript, React Native, Expo, Node.js and Firebase to build web and mobile apps, and where AI fits into my workflow.',
      },
      contact: {
        title: 'Contact me about a web or mobile project',
        description:
          'Get in touch with Kike García, a full-stack developer in Madrid. Share your idea for an app, a website or a custom CRM.',
      },
      ridenow: {
        title: 'RideNow · Taxi app in Venezuela',
        description:
          'How I built and maintain RideNow, from matching passengers with drivers to bank payments, Stripe, WhatsApp bookings and a custom CRM.',
      },
      pm: {
        title: 'PM Arquitectural · Website, CRM and mobile app',
        description:
          'How I built a public website, private CRM and mobile app for PM Arquitectural Glass & Mirror to manage crews, projects and payments.',
      },
      quikfixs: {
        title: 'QuikFixs · On-demand services for iOS',
        description:
          'Inside QuikFixs, an iOS marketplace built with Firebase that offered each request to local contractors and assigned it to the first to accept.',
      },
    },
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
      previous_month: 'Previous month',
      next_month: 'Next month',
      year_total: 'Last 12 months',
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
      work_intro: 'Three projects spanning mobility, construction and on-demand services.',
      read: 'View project',
      all: 'All projects',
      next: 'Next project',
      challenge: 'The challenge',
      approach: 'How I tackled it',
      screens: 'Product screens',
      about_intro: 'From graphic design in Venezuela to software in Madrid.',
      career: {
        title: 'My path',
        intro:
          'I’m Kike García. Before I wrote code, I designed visual identities for businesses in Venezuela. Today I build web and mobile apps from Madrid, from the first screen to the services behind it.',
        jump: 'Explore my path',
        stages: {
          design: {
            label: 'Venezuela',
            title: 'I started as a graphic designer.',
            text: 'I designed social media graphics, brand identities and packaging for businesses. What catches someone’s eye as they walk past a shelf or scroll through a feed? That question taught me what to emphasize and what to leave out.',
          },
          web: {
            label: 'Freelance',
            title: 'Web developer',
            text: 'Building websites for clients made me think beyond a single layout. What happens when a headline wraps, someone opens the page on a phone or a form fails to send? I could answer those questions in code.',
          },
          training: {
            label: 'SoyHenry',
            title: 'Full-stack training',
            text: 'At SoyHenry I learned to follow a user action through an entire application, from a click in the browser to a request on the server and a record in the database.',
          },
          projects: {
            label: 'PM · QuikFixs',
            title: 'Web and mobile products',
            text: 'For PM Arquitectural I connected the office and the job site through a CRM and a private app. For QuikFixs, a project now on hold, I built the flow that assigned each job to the first contractor to accept it.',
          },
          rides: {
            label: '2023–present · RideNow',
            title: 'Full-stack developer',
            text: 'I joined Ride Now Taxis in 2023 and built the mobile app, website, CRM and Cloud Functions myself. One of the biggest challenges was offering a ride to several drivers while making sure only one could accept it. RideNow is still in service. I maintain it from Madrid and continue to develop new features.',
          },
        },
      },
      focus: 'What I look for',
      about_detail:
        'I start with the decision a person needs to make. For a driver, that might mean comparing the distance to the pickup with the length of the trip. I put those details together so the driver can weigh both at a glance.',
      ai: 'I use AI in my editor and terminal to explore code, compare solutions and test changes.',
      tool_notes: {
        typescript: 'I model ride states so the app and server share the same rules.',
        javascript: 'I use it for browser interactions, from handling clicks to animating an SVG.',
        react:
          'I build dashboards with reusable components for finding, filtering and managing records.',
        react_native: 'I build RideNow’s mobile screens for passengers and drivers.',
        expo: 'I integrate device features like location and prepare builds for iOS and Android.',
        tauri: 'I bring web interfaces like the RideNow CRM to the desktop.',
        node: 'I run JavaScript on the server to connect apps with external services.',
        postgres: 'I model related records and query them with SQL.',
        firebase: 'I connect real-time updates and notifications so drivers receive ride offers.',
        firestore: 'I store users and rides in documents that both the app and CRM can query.',
        functions: 'I handle ride events and coordinate the distribution of requests to drivers.',
        antigravity: 'A development environment that brings the editor and coding agents together.',
        codex: 'A coding agent for exploring a repository, editing code and running tests.',
        claude_code:
          'A coding assistant for understanding and editing a project from the terminal.',
        gentle_shell: 'My terminal workspace for projects and AI tools.',
      },
      stack_intro: 'The tools I use to build apps, connect services and code with AI.',
      languages:
        'I use TypeScript to describe the data shared by the app and its services, including the states a trip can move through.',
      interfaces:
        'I build web interfaces with React, mobile apps with React Native and Expo, and desktop tools with Tauri.',
      services:
        'I use Cloud Functions for trip logic and Firebase for live updates. For relational data, I work with PostgreSQL.',
      contact_intro: 'Tell me what you’re building, who it’s for and where you need a hand.',
      more_about: 'More about me',
      more_stack: 'Explore my stack',
      cases: {
        ridenow: {
          result: '',
          challenge:
            'One passenger can request a taxi while several nearby drivers are comparing trips. How do you keep everyone informed about who accepted, whether the fare was paid and what happens next?',
          approach:
            'I built the service around the decisions people make during a trip. Each step determines what the passenger, the driver and the support team need to see.',
        },
        pm: {
          result: '',
          challenge:
            'The office needs to know who is responsible for each job and who owes payment. Crews need to create and update projects while moving between sites. How could both work from the same project?',
          approach:
            'I kept the public website separate from the company’s internal tools. I made the project the common thread between the CRM and the mobile app.',
        },
        quikfixs: {
          result: '',
          challenge:
            'What happens when several contractors want to take the same job? The offer had to reach everyone at once, but only one person or company could take it.',
          approach:
            'I built the flow around one rule. Every contractor could see the request, and the first to accept got the job. Follow a painting request from the homeowner to the contractor.',
        },
      },
    },
    language: 'Language',
    theme: 'Theme',
    themes: { system: 'System', light: 'Light', dark: 'Dark', forest: 'Forest' },
    nav: {
      home: 'Home',
      shortcuts: 'Quick navigation',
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
      introduction: ['I design and build', 'web and mobile apps.'],
      profession: 'Engineer',
      detail:
        'I started in graphic design. Today I work on everything from interfaces to cloud services.',
      portrait_alt: 'Portrait of Kike García wearing AirPods',
      replay: 'Replay portrait animation',
      explore: 'Explore my work',
      location: 'Madrid, Spain',
      about: 'I started as a graphic designer.',
      story:
        'In Venezuela, I designed social media graphics, brand identities and packaging for businesses. I learned to ask what people should see first. That question still guides me when I design a screen for a driver who has seconds to choose a ride. I moved into freelance web development, studied full-stack development at SoyHenry and joined Ride Now Taxis in 2023.',
      technologies: 'My stack',
      ai: 'AI-assisted development',
      interfaces: 'Web, mobile & desktop',
      services: 'Services & data',
      languages: 'Languages',
    },
    work: {
      title: 'Selected work',
      rides: 'Mobility',
      construction: 'Construction',
      services: 'On-demand services',
      ride_detail:
        'RideNow connects passengers with taxi drivers in Venezuela. It’s my largest project to date. I designed and built the entire service myself, from the mobile app to the tools the operations team uses every day.',
      controls: {
        simulation: 'Simulation',
        pause: 'Pause',
        resume: 'Resume',
      },
      ride_case: {
        title: 'Four parts of RideNow',
        chat: {
          request: 'Hi! I need a taxi.',
          question: 'Where’s the pickup?',
          location: 'My location',
          answer: 'Request received!',
        },
        receipt: 'Receipt',
        scenes: {
          whatsapp: {
            title: 'WhatsApp',
            description:
              'A passenger requests a taxi in WhatsApp, shares their pickup location and gets confirmation from RideNow.',
            states: ['Requesting a taxi', 'Sharing location', 'Request received'],
          },
          payment: {
            title: 'Payment',
            description:
              'After a driver accepts, a card payment is processed through Stripe and a receipt confirms the fare.',
            states: ['Card selected', 'Verifying payment', 'Payment confirmed'],
          },
          dispatch: {
            title: 'Dispatch',
            description:
              'A request reaches three nearby drivers. One accepts and follows the route to the passenger.',
            states: ['Finding drivers', 'Offers sent', 'Ride accepted'],
          },
          trip: {
            title: 'Trip',
            description:
              'An isometric taxi picks up a passenger and travels through the city to the destination.',
            states: ['Pickup', 'On the way', 'Arrived'],
          },
        },
        components: {
          backend:
            'I wrote the backend that distributes requests, updates trip status and handles payment confirmations. I used Firebase Realtime Database for live offers.',
          app: 'I designed the passenger and driver interfaces in React Native with Expo. I integrated third-party sign-in and session management for both experiences.',
          website:
            'I built the public website so passengers can explore ride options and prospective drivers can learn how to join. Both can download the same app.',
          crm: 'I built a React dashboard for the operations team to review driver applications manually, handle incidents and track payments and collections. I also integrated Meta Business.',
        },
        stages: {
          whatsapp: [
            'Requesting a taxi',
            'I designed the pickup around a fixed pin. Passengers move the map until the pin marks the right entrance. I also integrated WhatsApp Business so people can request a taxi from a chat.',
          ],
          dispatch: [
            'Sharing offers with drivers',
            'Sending a request to one driver at a time meant waiting for each response. I switched to sending it to several nearby drivers at once. Drivers can compare offers by distance to pickup and destination before choosing one.',
          ],
          payment: [
            'Collecting the fare',
            'I moved payment to the point when a driver accepts. The driver can head to the pickup once payment is confirmed. I integrated Pago Móvil and C2P with Venezuelan banks and Stripe for international payments.',
          ],
          trip: [
            'Keeping the trip in reach',
            'I used Firebase Cloud Messaging for background notifications and campaigns. In-app chat lets riders and drivers coordinate. If coverage drops, the driver can still see the active trip stored on the phone.',
          ],
          support: [
            'Resolving incidents',
            'When a passenger reports a payment issue, support needs the trip details too. I brought trip records, payments and collections together in the CRM so the team can check what happened.',
          ],
        },
      },
      pm_detail:
        'I built the public website, private CRM and internal mobile app for PM Arquitectural Glass & Mirror. Together they cover the work from a client’s first inquiry to collecting payment for a completed job.',
      pm_case: {
        title: 'Three tools for PM',
        visit: 'Visit PM website',
        private_access: 'Internal use only · CRM and mobile app',
        parts: {
          site: [
            'Public website',
            'A place for potential clients to explore glasswork and remodeling services, see completed projects and request a quote.',
          ],
          office: [
            'Private CRM',
            'The office manages clients, workers, project managers and the money due on each job.',
          ],
          mobile: [
            'Mobile app',
            'The company’s own field crews can create projects and keep job details up to date from the site.',
          ],
        },
        stages: {
          facade: [
            'Showing the finished work',
            'For a client choosing a glass installer, a finished job tells a clearer story than a list of materials. I built the website around services and a gallery of completed work, with a direct path to requesting a quote.',
          ],
          team: [
            'Putting the team together',
            'I organized the CRM around a question the office needs to answer for each job. Who hired PM, who manages the project and which workers are assigned to it? The project record brings those people together.',
          ],
          field: [
            'Creating a project on site',
            'A job can start with a site visit. I built the private mobile app so the team can create the project there, add the job details and update them as the work progresses.',
          ],
          collection: [
            'Tracking subcontract payments',
            'When another company hires PM as a subcontractor, that company owes PM for the work. I linked each payment to the project in the CRM so the office can check what the contractor has paid and what is still due.',
          ],
        },
        scenes: {
          facade: {
            title: 'Glasswork',
            description:
              'A technical drawing becomes a glazed pavilion as the frame and glass panels slide into place.',
            states: ['Floor plan', 'Installing glass', 'Facade complete'],
          },
          team: {
            title: 'CRM',
            description: 'A project connects the client, the project manager and the crew.',
            states: ['Project created', 'Linking people', 'Team assigned'],
          },
          field: {
            title: 'Mobile app',
            description: 'A project plan appears on a phone and the field team saves its progress.',
            states: ['New project', 'Adding details', 'Project saved'],
          },
          collection: {
            title: 'Payments',
            description:
              'A simulated project balance falls as payments from the contractor are recorded.',
            states: ['Balance due', 'Recording payments', 'Paid in full'],
          },
        },
        terms: {
          client: 'Client',
          manager: 'Manager',
          crew: 'Crew',
          project: 'Project',
          progress: 'Progress',
          balance: 'Balance due',
          paid: 'Paid',
          contractor: 'Contractor',
          save: 'Saved',
        },
      },
      fix_detail:
        'QuikFixs connected people who needed a job done with independent professionals and companies offering services. I worked on the iOS app and its Firebase integration.',
      fix_case: {
        title: 'What was released',
        visit: 'Project website',
        store: 'App Store listing',
        status: 'Project on hold · Service offline',
        parts: {
          website: [
            'Website',
            'The public site introduced the services and explained how customers and contractors could use QuikFixs.',
          ],
          ios: [
            'iOS app',
            'The app launched on iOS. Its App Store listing remains available for reference, but the service is no longer operating.',
          ],
          android: ['Android', 'The project went on hold before the Android version was released.'],
        },
        stages: {
          request: [
            'Describing the job',
            'A homeowner might need a room painted today and a lawn mowed next week. I built a common request flow for jobs ranging from gardening to electrical installation and renovation. Here, the homeowner wants the exterior of the house painted.',
          ],
          broadcast: [
            'Reaching everyone at once',
            'I connected the app to Firebase. When the customer submitted a request, all contractors received the same offer at once. Independent professionals and companies had the same opportunity to take the job.',
          ],
          acceptance: [
            'Who gets the job?',
            'The first contractor to accept got the job. In this example, the independent painter responds before the other two. The customer now has one contractor, and the same job is no longer available to anyone else.',
          ],
        },
        scenes: {
          request: {
            title: 'Request',
            description:
              'A roller paints the front of a small house to illustrate a painting request.',
            states: ['Choosing a service', 'Exterior painting', 'Request ready'],
          },
          broadcast: {
            title: 'Distribution',
            description:
              'One painting request reaches a company and two independent professionals at the same time.',
            states: ['Request created', 'Sending offer', 'Offer delivered'],
          },
          acceptance: {
            title: 'Assignment',
            description:
              'The first independent professional accepts. The same offer closes for the remaining contractors.',
            states: ['Offer open', 'First response', 'Job assigned'],
          },
        },
        terms: {
          paint: 'Painting',
          company: 'Company',
          independent: 'Independent',
          accepted: 'Accepted',
          closed: 'Closed',
        },
      },
      visit: 'Visit RideNow',
      preview: 'Open case',
      showcase: {
        label: 'Inside the app',
        title: 'Screen by screen',
        intro: 'Scroll through the key moments as the people using the app see them.',
        placeholder: 'Screen capture',
        now: 'now',
        projects: {
          ridenow: [
            {
              id: 'request',
              title: 'Set the pickup',
              text: 'The passenger moves the map until the fixed pin marks the right entrance, then confirms the destination.',
              island: 'Pickup set',
              notice: ['RideNow', 'Looking for nearby drivers…'],
              chip: 'Fixed pin',
            },
            {
              id: 'offers',
              title: 'Offers go out at once',
              text: 'The request reaches several nearby drivers at the same time. Each one sees the distance to the pickup and the destination.',
              island: 'Offer sent',
              notice: ['New trip offer', 'Compare pickup and destination'],
              chip: 'Several drivers',
            },
            {
              id: 'payment',
              title: 'Pay when a driver accepts',
              text: 'Payment happens the moment a driver accepts, so the driver heads out only once it’s confirmed.',
              island: 'Payment confirmed',
              notice: ['Driver accepted', 'Your fare is confirmed.'],
              chip: 'Pago Móvil · Stripe',
            },
            {
              id: 'trip',
              title: 'Stay in touch on the way',
              text: 'Push notifications and in-app chat keep both sides informed. The active trip stays on the driver’s phone if coverage drops.',
              island: 'Driver arriving',
              notice: ['Your driver is here', 'Meet at the pickup point.'],
              chip: 'In-app chat',
            },
          ],
          pm: [
            {
              id: 'quote',
              title: 'A quote request arrives',
              text: 'A client browses finished jobs on the website and asks for a quote.',
              island: 'New quote',
              notice: ['Website', 'Quote request · Glasswork'],
              chip: 'Website → CRM',
            },
            {
              id: 'project',
              title: 'Create the job on site',
              text: 'During the site visit, the crew opens a project from the phone and adds the job details.',
              island: 'Project created',
              notice: ['New project', 'Assigned to the crew'],
              chip: 'Mobile app',
            },
            {
              id: 'progress',
              title: 'Update it between sites',
              text: 'Crews update progress as the work moves forward. The office follows the same project in the CRM.',
              island: 'Progress saved',
              notice: ['Project update', 'Installation in progress'],
              chip: 'One shared project',
            },
            {
              id: 'payment',
              title: 'Track what is still owed',
              text: 'Each payment is linked to its project, so the office knows what a contractor has paid and what is still due.',
              island: 'Payment logged',
              notice: ['Payment recorded', 'Balance updated in the CRM'],
              chip: 'Balance due',
            },
          ],
          quikfixs: [
            {
              id: 'services',
              title: 'Pick a service',
              text: 'From painting to electrical work and glass installation, every job starts from the same catalogue.',
              island: 'Orlando, FL',
              notice: ['QuikFixs', 'Services available at your address'],
              chip: 'One catalogue',
            },
            {
              id: 'request',
              title: 'Describe the job',
              text: 'Each service asks for what a contractor needs to quote it: sizes, materials and quantities.',
              island: 'Request draft',
              notice: ['Service detail', 'Glass wall · 5 × 8 ft'],
              chip: 'Job details',
            },
            {
              id: 'checkout',
              title: 'Confirm the request',
              text: 'The customer reviews the service address and the total, then places the request.',
              island: 'Request sent',
              notice: ['Request placed', 'Looking for contractors…'],
              chip: 'Card payment',
            },
            {
              id: 'broadcast',
              title: 'The first to accept gets it',
              text: 'The request reaches every contractor at once. As soon as one accepts, the job closes for everyone else.',
              island: 'Job accepted',
              notice: ['Request accepted', 'A contractor took your job'],
              chip: 'First response',
            },
          ],
        },
      },
    },
    editor: {
      title: 'Write me a note',
      topic: 'What’s on your mind?',
      topics: [
        ['New project', 'What would you like to build? Who will use it and when do you need it?'],
        ['Existing app', 'What does your app do today? What would you like to improve?'],
        ['Job opportunity', 'Tell me about the team, the role and how you work.'],
        ['Other', 'What would you like to talk about?'],
      ],
      name: 'Your name',
      optional: 'Optional',
      email: 'Your email',
      message: 'Message',
      required: 'Please write at least a couple of sentences.',
      invalid: 'Check your email address and message, then try again.',
      hint: 'I’ll reply to the email address you enter. It’s only used to answer you.',
      send: 'Send message',
      sending: 'Sending…',
      sent: 'Thanks! Your message is on its way. I’ll get back to you soon.',
      failed: 'The message couldn’t be sent. Open your email app or copy it instead.',
      limited: 'Too many messages in a short time. Please try again later or email me.',
      open: 'Open email app',
      copy: 'Copy message',
      copied: 'Message copied.',
      fallback: 'Select and copy your message here.',
      replay: 'Replay',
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
    search: {
      work: {
        title: 'Proyectos de desarrollo web y móvil',
        description:
          'Conoce cómo desarrollé una plataforma de taxis, un CRM para la construcción y una app de servicios para iOS, desde el diseño hasta el backend.',
      },
      about: {
        title: 'Del diseño gráfico al desarrollo full stack',
        description:
          'Soy Kike García, desarrollador full stack en Madrid. Conoce mi trayectoria desde el diseño gráfico en Venezuela hasta el desarrollo y mantenimiento de RideNow.',
      },
      stack: {
        title: 'Tecnologías para desarrollo web y móvil',
        description:
          'Así uso TypeScript, React Native, Expo, Node.js y Firebase en mis proyectos web y móviles y cómo integro la IA en mi trabajo diario.',
      },
      contact: {
        title: 'Contacto para proyectos web y móviles',
        description:
          'Contacta con Kike García, desarrollador full stack en Madrid. Cuéntame qué necesitas para tu aplicación móvil, sitio web o CRM a medida.',
      },
      ridenow: {
        title: 'RideNow · App de taxis en Venezuela',
        description:
          'Cómo desarrollé y mantengo RideNow, desde la asignación de viajes y los pagos con bancos venezolanos y Stripe hasta las reservas por WhatsApp y el CRM.',
      },
      pm: {
        title: 'PM Arquitectural · Web, CRM y app móvil',
        description:
          'Así desarrollé la web pública, el CRM privado y la app móvil de PM Arquitectural Glass & Mirror para gestionar equipos, proyectos y cobros.',
      },
      quikfixs: {
        title: 'QuikFixs · App de servicios para iOS',
        description:
          'Cómo funcionaba QuikFixs, una app para iOS que usaba Firebase para enviar cada solicitud a los contratistas y asignarla al primero que aceptara.',
      },
    },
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
      previous_month: 'Mes anterior',
      next_month: 'Mes siguiente',
      year_total: 'Últimos 12 meses',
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
      work_intro: 'Tres proyectos de movilidad, construcción y servicios bajo demanda.',
      read: 'Ver proyecto',
      all: 'Todos los proyectos',
      next: 'Siguiente proyecto',
      challenge: 'El reto',
      approach: 'Cómo lo abordé',
      screens: 'Pantallas del producto',
      about_intro: 'Del diseño gráfico en Venezuela al desarrollo de software en Madrid.',
      career: {
        title: 'Mi trayectoria',
        intro:
          'Soy Kike García. Antes de escribir código, diseñaba identidades visuales para empresas en Venezuela. Hoy, desde Madrid, desarrollo aplicaciones web y móviles, desde la primera pantalla hasta los servicios que la hacen funcionar.',
        jump: 'Recorrer mi trayectoria',
        stages: {
          design: {
            label: 'Venezuela',
            title: 'Empecé como diseñador gráfico.',
            text: 'Trabajé para empresas creando piezas para redes sociales, identidades corporativas y packaging. Me interesaba qué veía primero alguien al pasar frente a un estante o al deslizar el dedo por una publicación. Así aprendí a decidir qué destacar y qué quitar.',
          },
          web: {
            label: 'Freelance',
            title: 'Desarrollador web',
            text: 'Al crear sitios web para clientes empecé a pensar en lo que pasaba después de entregar un diseño. ¿Qué ocurre si el título ocupa dos líneas, si alguien entra desde el móvil o si falla un formulario? Programar me permitió resolverlo yo mismo.',
          },
          training: {
            label: 'SoyHenry',
            title: 'Formación full stack',
            text: 'En SoyHenry aprendí a seguir el recorrido de una acción de principio a fin, desde un clic en el navegador hasta la petición al servidor y el registro en la base de datos.',
          },
          projects: {
            label: 'PM · QuikFixs',
            title: 'Productos web y móviles',
            text: 'Para PM Arquitectural conecté la oficina y la obra mediante un CRM y una app privada. En QuikFixs, un proyecto ahora en pausa, desarrollé el flujo que asignaba cada servicio al primer contratista que lo aceptara.',
          },
          rides: {
            label: '2023–actualidad · RideNow',
            title: 'Programador full stack',
            text: 'En 2023 me incorporé a Ride Now Taxis. Desarrollé por mi cuenta la app móvil, la web, el CRM y las Cloud Functions. Uno de los mayores retos fue ofrecer el mismo viaje a varios conductores y conseguir que solo uno pudiera aceptarlo. RideNow sigue en funcionamiento y desde Madrid me encargo de su mantenimiento y del desarrollo de nuevas funcionalidades.',
          },
        },
      },
      focus: 'En qué me fijo',
      about_detail:
        'Empiezo por la decisión que tiene que tomar la persona. Un conductor, por ejemplo, compara la distancia hasta el pasajero con la del viaje. Por eso reúno esos dos datos para que pueda decidir de un vistazo.',
      ai: 'Desde el editor y la terminal, uso IA para explorar el código, comparar soluciones y comprobar cambios con pruebas.',
      tool_notes: {
        typescript:
          'Describo los estados de un viaje para que la app y el servidor compartan las mismas reglas.',
        javascript:
          'Lo uso para las interacciones del navegador, desde responder a un clic hasta animar un SVG.',
        react:
          'Construyo paneles con componentes reutilizables para buscar, filtrar y gestionar registros.',
        react_native: 'Desarrollo las pantallas móviles de RideNow para pasajeros y conductores.',
        expo: 'Integro funciones del teléfono como la ubicación y preparo las versiones para iOS y Android.',
        tauri: 'Llevo interfaces web como el CRM de RideNow al escritorio.',
        node: 'Ejecuto JavaScript en el servidor para conectar aplicaciones con servicios externos.',
        postgres: 'Modelo datos relacionados y los consulto con SQL.',
        firebase:
          'Conecto actualizaciones en tiempo real y notificaciones para que los conductores reciban ofertas de viaje.',
        firestore:
          'Guardo los datos de usuarios y viajes en documentos que la app y el CRM pueden consultar.',
        functions: 'Proceso eventos de viaje y coordino el envío de solicitudes a los conductores.',
        antigravity: 'Un entorno de desarrollo que reúne el editor y los agentes de programación.',
        codex: 'Un agente para explorar un repositorio, modificar código y ejecutar pruebas.',
        claude_code:
          'Un asistente de programación para analizar y editar un proyecto desde la terminal.',
        gentle_shell: 'Mi espacio de terminal para trabajar con proyectos y herramientas de IA.',
      },
      stack_intro:
        'Las herramientas que uso para crear aplicaciones, conectar servicios y programar con IA.',
      languages:
        'Uso TypeScript para describir los datos que comparten la aplicación y sus servicios, como los estados por los que pasa un viaje.',
      interfaces:
        'Desarrollo interfaces web con React, aplicaciones móviles con React Native y Expo y herramientas de escritorio con Tauri.',
      services:
        'Uso Cloud Functions para la lógica de los viajes y Firebase para las actualizaciones en tiempo real. Para datos relacionales trabajo con PostgreSQL.',
      contact_intro: 'Cuéntame qué estás construyendo, para quién y en qué necesitas ayuda.',
      more_about: 'Más sobre mí',
      more_stack: 'Ver mis herramientas',
      cases: {
        ridenow: {
          result: '',
          challenge:
            'Cuando un pasajero pide un taxi, varios conductores cercanos pueden estar comparando viajes. ¿Cómo hacer que todos sepan quién aceptó la solicitud, si se confirmó el pago y qué toca hacer después?',
          approach:
            'Para diseñar cada paso del viaje, partí de las decisiones que toman el pasajero, el conductor y el equipo de soporte. Eso me ayudó a definir qué información mostrar a cada uno y en qué momento.',
        },
        pm: {
          result: '',
          challenge:
            'La oficina necesita saber quién está a cargo de cada obra y quién debe pagarla. Los equipos se desplazan entre obras y necesitan crear y actualizar proyectos desde el móvil. ¿Cómo hacer que ambos trabajen sobre la misma información?',
          approach:
            'Separé la web que visitan los clientes de las herramientas internas de la empresa. En el CRM y la app móvil, organicé la información alrededor de una misma ficha de proyecto.',
        },
        quikfixs: {
          result: '',
          challenge:
            '¿Qué pasa cuando varios contratistas quieren aceptar el mismo trabajo? La oferta tenía que llegar a todos a la vez y solo una persona o empresa podía quedarse con ella.',
          approach:
            'Organicé el proceso alrededor de una regla sencilla. Todos recibían la solicitud y el primero en aceptarla se quedaba con el trabajo. Así funcionaba para alguien que quería pintar su casa.',
        },
      },
    },
    language: 'Idioma',
    theme: 'Tema',
    themes: { system: 'Sistema', light: 'Claro', dark: 'Oscuro', forest: 'Bosque' },
    nav: {
      home: 'Inicio',
      shortcuts: 'Navegación rápida',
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
      introduction: ['Diseño y desarrollo', 'apps web y móviles.'],
      profession: 'Desarrollador',
      detail:
        'Empecé en el diseño gráfico. Hoy trabajo desde la interfaz hasta los servicios en la nube.',
      portrait_alt: 'Retrato de Kike García con AirPods',
      replay: 'Repetir animación del retrato',
      explore: 'Ver mis proyectos',
      location: 'Madrid, España',
      about: 'Empecé como diseñador gráfico.',
      story:
        'En Venezuela trabajé para empresas creando piezas para redes sociales, identidades corporativas y packaging. Allí aprendí a preguntarme qué debería ver primero una persona. Hoy me hago la misma pregunta al diseñar una pantalla para un conductor que tiene segundos para elegir un viaje. Pasé al desarrollo web como freelance, me formé en desarrollo full stack en SoyHenry y en 2023 me incorporé a Ride Now Taxis.',
      technologies: 'Mi stack',
      ai: 'Desarrollo con IA',
      interfaces: 'Web, móvil y escritorio',
      services: 'Servicios y datos',
      languages: 'Lenguajes',
    },
    work: {
      title: 'Proyectos',
      rides: 'Movilidad',
      construction: 'Construcción',
      services: 'Servicios bajo demanda',
      ride_detail:
        'RideNow conecta a pasajeros con taxistas en Venezuela. Es el proyecto más grande que he hecho hasta ahora. Diseñé y desarrollé por mi cuenta todo el servicio, desde la app hasta las herramientas del equipo de operaciones.',
      controls: {
        simulation: 'Simulación',
        pause: 'Pausar',
        resume: 'Reanudar',
      },
      ride_case: {
        title: 'Las cuatro partes de RideNow',
        chat: {
          request: '¡Hola! Necesito un taxi.',
          question: '¿Dónde te recogemos?',
          location: 'Mi ubicación',
          answer: '¡Solicitud recibida!',
        },
        receipt: 'Recibo',
        scenes: {
          whatsapp: {
            title: 'WhatsApp',
            description:
              'Un pasajero pide un taxi por WhatsApp, comparte el punto de recogida y recibe la confirmación de RideNow.',
            states: ['Petición de taxi', 'Enviando ubicación', 'Solicitud recibida'],
          },
          payment: {
            title: 'Pago',
            description:
              'Tras la aceptación del conductor, Stripe procesa el pago con tarjeta y se emite el recibo del viaje.',
            states: ['Tarjeta elegida', 'Verificando pago', 'Pago confirmado'],
          },
          dispatch: {
            title: 'Asignación',
            description:
              'Tres conductores cercanos reciben una solicitud. Uno acepta y sigue la ruta hasta el pasajero.',
            states: ['Buscando conductores', 'Ofertas enviadas', 'Viaje aceptado'],
          },
          trip: {
            title: 'Viaje',
            description:
              'Un taxi isométrico recoge al pasajero y recorre la ciudad hasta llegar a su destino.',
            states: ['Recogida', 'En camino', 'En destino'],
          },
        },
        components: {
          backend:
            'Programé la lógica que distribuye solicitudes, actualiza el estado del viaje y procesa las confirmaciones de pago. Usé Firebase Realtime Database para las ofertas en tiempo real.',
          app: 'Diseñé las interfaces de pasajero y conductor y las desarrollé con React Native y Expo. Integré el inicio de sesión con terceros y la gestión de sesiones para ambos perfiles.',
          website:
            'Construí la web pública para que los pasajeros conozcan las opciones de viaje y los conductores sepan cómo incorporarse. Ambos pueden descargar la misma app.',
          crm: 'Desarrollé un panel en React para verificar conductores manualmente, atender incidencias y consultar pagos y cobros. También integré Meta Business en el CRM.',
        },
        stages: {
          whatsapp: [
            'Pedir un taxi',
            'Para precisar la recogida, dejé el marcador fijo en el centro de la pantalla. El pasajero mueve el mapa hasta señalar la entrada correcta. También integré WhatsApp Business para que pueda pedir un taxi desde el chat.',
          ],
          dispatch: [
            'Distribuir las ofertas',
            'Al enviar la solicitud a un conductor por turno, el pasajero tenía que esperar cada respuesta. Cambié el sistema para ofrecer el viaje a varios conductores cercanos a la vez. Cada uno puede comparar la distancia hasta la recogida y el destino de varias ofertas antes de elegir.',
          ],
          payment: [
            'Confirmar el cobro',
            'Moví el pago al momento en que un conductor acepta el viaje. Una vez confirmado el cobro, el conductor puede ir a buscar al pasajero. Integré Pago Móvil y C2P con bancos venezolanos y Stripe para los pagos internacionales.',
          ],
          trip: [
            'Mantener el contacto',
            'Implementé notificaciones en segundo plano y campañas con Firebase Cloud Messaging. El chat de la app permite coordinar la recogida. Si se pierde la cobertura, el conductor conserva los datos del viaje activo en el teléfono.',
          ],
          support: [
            'Resolver una incidencia',
            'Cuando un pasajero reporta un problema con un cobro, soporte también necesita saber qué pasó con el viaje. Reuní los registros de viajes, pagos y cobros en el CRM para que el equipo pueda contrastarlos desde el mismo panel.',
          ],
        },
      },
      pm_detail:
        'Desarrollé la web pública, el CRM privado y la app móvil interna de PM Arquitectural Glass & Mirror. Las tres herramientas cubren el recorrido desde la primera consulta de un cliente hasta el cobro de la obra.',
      pm_case: {
        title: 'Tres herramientas para PM',
        visit: 'Visitar la web de PM',
        private_access: 'Uso interno · CRM y app móvil',
        parts: {
          site: [
            'Web pública',
            'Los clientes pueden explorar los servicios de cristalería y reformas, ver obras terminadas y solicitar un presupuesto.',
          ],
          office: [
            'CRM privado',
            'Desde la oficina se gestionan los clientes, los trabajadores, los responsables de obra y los cobros de cada proyecto.',
          ],
          mobile: [
            'App móvil',
            'El equipo de PM puede crear proyectos y mantener al día la información de cada obra desde el lugar de trabajo.',
          ],
        },
        stages: {
          facade: [
            'Mostrar el trabajo terminado',
            'Para elegir quién instalará una fachada de vidrio, ayuda ver cómo quedó una obra similar. Organicé la web en torno a los servicios y la galería de proyectos terminados, con acceso directo a la solicitud de presupuesto.',
          ],
          team: [
            'Organizar el equipo de cada obra',
            'Diseñé el CRM para que la oficina pudiera responder tres preguntas desde la ficha del proyecto. ¿Quién contrató a PM? ¿Quién dirige la obra? ¿Qué trabajadores están asignados? Así se puede consultar el papel de cada persona en cada proyecto.',
          ],
          field: [
            'Crear un proyecto a pie de obra',
            'Una obra puede empezar con una visita. Desarrollé la app privada para que el equipo pueda dar de alta el proyecto allí mismo, añadir los datos del trabajo y actualizarlos conforme avanza la obra.',
          ],
          collection: [
            'Controlar los cobros como subcontratista',
            'Cuando otra empresa subcontrata a PM, es esa empresa la que debe pagar por el trabajo. Vinculé los cobros a cada proyecto en el CRM para que la oficina pueda revisar cuánto ha pagado el contratista y qué importe queda pendiente.',
          ],
        },
        scenes: {
          facade: {
            title: 'Cristalería',
            description:
              'Un plano se convierte en un pabellón al montar la estructura y los paneles de vidrio.',
            states: ['Plano de obra', 'Instalando el vidrio', 'Fachada terminada'],
          },
          team: {
            title: 'CRM',
            description:
              'La ficha del proyecto se conecta con el cliente, el responsable de obra y el equipo.',
            states: ['Proyecto creado', 'Vinculando personas', 'Equipo asignado'],
          },
          field: {
            title: 'App móvil',
            description:
              'El equipo registra el plano de una obra en el teléfono y guarda el avance del proyecto.',
            states: ['Nuevo proyecto', 'Añadiendo datos', 'Proyecto guardado'],
          },
          collection: {
            title: 'Cobros',
            description:
              'El saldo pendiente de una obra disminuye al registrar los pagos del contratista.',
            states: ['Saldo pendiente', 'Registrando cobros', 'Cobro completo'],
          },
        },
        terms: {
          client: 'Cliente',
          manager: 'Responsable',
          crew: 'Equipo',
          project: 'Proyecto',
          progress: 'Avance',
          balance: 'Pendiente',
          paid: 'Cobrado',
          contractor: 'Contratista',
          save: 'Guardado',
        },
      },
      fix_detail:
        'QuikFixs conectaba a personas que necesitaban un servicio con profesionales independientes y empresas que lo ofrecían. Trabajé en la app de iOS y su integración con Firebase.',
      fix_case: {
        title: 'Qué llegó a publicarse',
        visit: 'Web del proyecto',
        store: 'Ficha en App Store',
        status: 'Proyecto en pausa · Servicio inactivo',
        parts: {
          website: [
            'Sitio web',
            'La web pública presentaba los servicios y explicaba cómo funcionaba QuikFixs para clientes y contratistas.',
          ],
          ios: [
            'App para iOS',
            'La aplicación se publicó en iOS. La ficha de App Store se conserva como referencia, aunque el servicio ya no está operativo.',
          ],
          android: [
            'Android',
            'El proyecto quedó en pausa antes de que se publicara la versión para Android.',
          ],
        },
        stages: {
          request: [
            'Describir el trabajo',
            'Una persona podía necesitar que le pintaran la casa y, otra semana, que le cortaran el césped. Diseñé un mismo proceso de solicitud para trabajos de jardinería, instalaciones eléctricas, reformas y otros servicios. En este ejemplo, el cliente pide pintar la fachada.',
          ],
          broadcast: [
            'Avisar a todos a la vez',
            'Conecté la app con Firebase. Al enviar la solicitud, todos los contratistas recibían la misma oferta al mismo tiempo. Tanto una empresa como un profesional independiente podían aceptar el trabajo.',
          ],
          acceptance: [
            '¿Quién se quedaba con el trabajo?',
            'El primero en aceptar se quedaba con el servicio. En el ejemplo, un pintor independiente responde antes que los demás. El cliente ya tiene un contratista asignado y el trabajo deja de estar disponible para el resto.',
          ],
        },
        scenes: {
          request: {
            title: 'Solicitud',
            description:
              'Un rodillo pinta la fachada de una casa para ilustrar el servicio solicitado.',
            states: ['Elegir servicio', 'Pintura exterior', 'Solicitud lista'],
          },
          broadcast: {
            title: 'Distribución',
            description:
              'Una empresa y dos profesionales independientes reciben a la vez la misma solicitud de pintura.',
            states: ['Solicitud creada', 'Enviando oferta', 'Oferta entregada'],
          },
          acceptance: {
            title: 'Asignación',
            description:
              'Un profesional independiente acepta primero y la oferta se cierra para los demás contratistas.',
            states: ['Oferta abierta', 'Primera respuesta', 'Trabajo asignado'],
          },
        },
        terms: {
          paint: 'Pintura',
          company: 'Empresa',
          independent: 'Independiente',
          accepted: 'Aceptada',
          closed: 'Cerrada',
        },
      },
      visit: 'Visitar RideNow',
      preview: 'Ver caso',
      showcase: {
        label: 'Dentro de la app',
        title: 'Pantalla a pantalla',
        intro: 'Recorre los momentos clave tal como los ve quien usa la aplicación.',
        placeholder: 'Captura de pantalla',
        now: 'ahora',
        projects: {
          ridenow: [
            {
              id: 'request',
              title: 'Fijar la recogida',
              text: 'El pasajero mueve el mapa hasta que el pin fijo marca la entrada correcta y confirma el destino.',
              island: 'Recogida fijada',
              notice: ['RideNow', 'Buscando conductores cercanos…'],
              chip: 'Pin fijo',
            },
            {
              id: 'offers',
              title: 'Ofertas a la vez',
              text: 'La solicitud llega a varios conductores cercanos al mismo tiempo. Cada uno ve la distancia a la recogida y al destino.',
              island: 'Oferta enviada',
              notice: ['Nueva oferta de viaje', 'Compara recogida y destino'],
              chip: 'Varios conductores',
            },
            {
              id: 'payment',
              title: 'Pagar al aceptar',
              text: 'El cobro ocurre en cuanto un conductor acepta, así sale hacia la recogida solo con el pago confirmado.',
              island: 'Pago confirmado',
              notice: ['Conductor asignado', 'Tu tarifa está confirmada.'],
              chip: 'Pago Móvil · Stripe',
            },
            {
              id: 'trip',
              title: 'En contacto durante el viaje',
              text: 'Las notificaciones y el chat mantienen informadas a ambas partes. El viaje activo sigue en el teléfono del conductor si se pierde la cobertura.',
              island: 'Conductor llegando',
              notice: ['Tu conductor llegó', 'Te espera en el punto de recogida.'],
              chip: 'Chat en la app',
            },
          ],
          pm: [
            {
              id: 'quote',
              title: 'Llega una solicitud',
              text: 'Un cliente revisa trabajos terminados en la web y pide un presupuesto.',
              island: 'Nuevo presupuesto',
              notice: ['Web', 'Solicitud · Trabajo en vidrio'],
              chip: 'Web → CRM',
            },
            {
              id: 'project',
              title: 'Crear el trabajo en obra',
              text: 'Durante la visita, el equipo abre un proyecto desde el teléfono y añade los detalles.',
              island: 'Proyecto creado',
              notice: ['Nuevo proyecto', 'Asignado al equipo'],
              chip: 'App móvil',
            },
            {
              id: 'progress',
              title: 'Actualizar entre obras',
              text: 'El equipo actualiza el avance a medida que progresa el trabajo. La oficina sigue el mismo proyecto en el CRM.',
              island: 'Avance guardado',
              notice: ['Proyecto actualizado', 'Instalación en curso'],
              chip: 'Un proyecto compartido',
            },
            {
              id: 'payment',
              title: 'Controlar lo pendiente',
              text: 'Cada pago queda vinculado a su proyecto y la oficina sabe qué ha pagado un contratista y qué falta.',
              island: 'Pago registrado',
              notice: ['Pago registrado', 'Saldo actualizado en el CRM'],
              chip: 'Saldo pendiente',
            },
          ],
          quikfixs: [
            {
              id: 'services',
              title: 'Elegir un servicio',
              text: 'De pintura a electricidad o instalación de vidrio, todos los trabajos parten del mismo catálogo.',
              island: 'Orlando, FL',
              notice: ['QuikFixs', 'Servicios disponibles en tu dirección'],
              chip: 'Un catálogo',
            },
            {
              id: 'request',
              title: 'Describir el trabajo',
              text: 'Cada servicio pide lo que un contratista necesita para presupuestarlo: medidas, materiales y cantidades.',
              island: 'Borrador',
              notice: ['Detalle del servicio', 'Pared de vidrio · 5 × 8 ft'],
              chip: 'Detalles del trabajo',
            },
            {
              id: 'checkout',
              title: 'Confirmar la solicitud',
              text: 'El cliente revisa la dirección del servicio y el total, y envía la solicitud.',
              island: 'Solicitud enviada',
              notice: ['Solicitud enviada', 'Buscando contratistas…'],
              chip: 'Pago con tarjeta',
            },
            {
              id: 'broadcast',
              title: 'El primero en aceptar se la queda',
              text: 'La solicitud llega a todos los contratistas a la vez. En cuanto uno acepta, el trabajo se cierra para los demás.',
              island: 'Trabajo aceptado',
              notice: ['Solicitud aceptada', 'Un contratista tomó tu trabajo'],
              chip: 'Primera respuesta',
            },
          ],
        },
      },
    },
    editor: {
      title: 'Escríbeme',
      topic: '¿De qué hablamos?',
      topics: [
        ['Nuevo proyecto', '¿Qué quieres crear? ¿Quién lo va a usar y para cuándo lo necesitas?'],
        ['App existente', '¿Qué hace tu aplicación y qué te gustaría mejorar?'],
        ['Oferta laboral', 'Cuéntame sobre el equipo, el puesto y la forma de trabajar.'],
        ['Otro', '¿Qué tienes en mente?'],
      ],
      name: 'Tu nombre',
      optional: 'Opcional',
      email: 'Tu correo',
      message: 'Mensaje',
      required: 'Escribe al menos un par de frases.',
      invalid: 'Revisa tu correo y el mensaje e inténtalo de nuevo.',
      hint: 'Te responderé al correo que indiques. Solo lo uso para contestarte.',
      send: 'Enviar mensaje',
      sending: 'Enviando…',
      sent: '¡Gracias! Tu mensaje va en camino. Te responderé pronto.',
      failed: 'No se pudo enviar. Abre tu correo o copia el mensaje.',
      limited: 'Demasiados mensajes en poco tiempo. Inténtalo más tarde o escríbeme por correo.',
      open: 'Abrir mi correo',
      copy: 'Copiar mensaje',
      copied: 'Mensaje copiado.',
      fallback: 'Selecciona y copia aquí tu mensaje.',
      replay: 'Repetir',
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
