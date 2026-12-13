import type { Technology } from './profile'

// Original 32-unit drawings. The accent is a separate ink so it can adapt to each surface.
export const technology_marks = {
  typescript: {
    outline: 'M3 9V7a4 4 0 0 1 4-4h12M29 25a4 4 0 0 1-4 4H12',
    detail: 'M4 13h11m-5.5 0v11M27 10.5c-1-2-7.5-2-7.5 1.8 0 4 8.5 2.4 8.5 6.7 0 3.8-6.5 4.7-9 1.9',
  },
  javascript: {
    outline: 'M3 9V7a4 4 0 0 1 4-4h12M29 25a4 4 0 0 1-4 4H12',
    detail:
      'M8 13h6v7a5 5 0 0 1-9.6 2M27 10.5c-1-2-7.5-2-7.5 1.8 0 4 8.5 2.4 8.5 6.7 0 3.8-6.5 4.7-9 1.9',
  },
  react: {
    outline:
      'M30 16a14 5.4 0 1 1-28 0 14 5.4 0 1 1 28 0ZM23 3.88a14 5.4-60 1 1-14 24.24A14 5.4-60 1 1 23 3.88Z',
    detail: 'M23 28.12A14 5.4 60 1 1 9 3.88a14 5.4 60 1 1 14 24.24ZM15.9 16h.2',
  },
  react_native: {
    outline:
      'M8 13V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3M24 19v7a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3v-3M14 6h4M15 26h2',
    detail: 'M29 11a14 4.6-21 1 1-26 10 14 4.6-21 1 1 26-10ZM15.9 16h.2',
  },
  expo: {
    outline: 'M2.5 23 13 6.5a3.6 3.6 0 0 1 6 0L29.5 23q-1 6-5.5 2L16 14 8 25q-4.5 4-5.5-2Z',
    detail: 'm13 26 3-4 3 4',
  },
  tauri: {
    outline: 'M11 12a9 9 0 1 1 11 8.8M19 11.5h2',
    detail: 'M21 20a9 9 0 1 1-11-8.8M11 20.5h2',
  },
  node: {
    outline:
      'm13 28-8-4.6a2 2 0 0 1-1-1.7V10.3a2 2 0 0 1 1-1.7l10-5.7a2 2 0 0 1 2 0l10 5.7a2 2 0 0 1 1 1.7v11.4a2 2 0 0 1-1 1.7l-8 4.6',
    detail: 'M11 21V11l10 10V11',
  },
  postgres: {
    outline:
      'M12 20 9 25Q5 26 3 13 1 2 12 5q5-3 10 0 10-1 6 10l-3 6q6-1 3 2-3 2-7 1M14 21q-5 5 1 5',
    detail: 'M22 18q-3-4 1-9-6-9-12 0-3 8 4 10l1 7q.5 5 4 2l1-8M14 11h.2',
  },
  firebase: {
    outline: 'M4 22 8 3l6 10 3-6 4 7 5-4 2 13-11 6q-1 .6-2 0L4 22Z',
    detail: 'm4 22 10-9m-5 12 12-11',
  },
  firestore: {
    outline: 'm3 9 13-6 13 6-13 6L3 9Zm0 13 13 7 13-7',
    detail: 'm3 15.5 13 6.5 13-6.5M16 15v7',
  },
  functions: {
    outline:
      'M11 4H8Q6 4 6 8v4q0 4-4 4 4 0 4 4v4q0 4 2 4h3M21 4h3q2 0 2 4v4q0 4 4 4-4 0-4 4v4q0 4-2 4h-3',
    detail: 'm18 9-6.5 8H18l-3.5 6',
  },
  antigravity: {
    outline: 'M3 26C9 20 9 4 16 4s7 16 13 22C24 26 21 15 16 15S8 26 3 26Z',
    detail: 'M16 21q0 3.5 3.5 3.5Q16 24.5 16 28q0-3.5-3.5-3.5Q16 24.5 16 21Z',
  },
  codex: {
    outline: 'M9 25q-6-.5-6-7-3-7 4-10 4-8 12-3 8-2 9 7 5 5-1 10-1 7-10 5',
    detail: 'm10 11 4 5-4 5m7-1h6',
  },
  claude_code: {
    outline: 'M6 20H3v-6h3V8h20v6h3v6h-3M6 20v5m5-5v5m10-5v5m5-5v5M6 20h20',
    detail: 'M11 13v2m10-2v2',
  },
  gentle_shell: {
    outline:
      'M16 19Q5 18 3 9l5-2 3-3h10l3 3 5 2q-2 9-13 10Zm0 0q7 5 1 10m2-5q3-5 8-4-3 5-8 4Zm-3-1q-4-4-10-2 4 5 10 2Z',
    detail: 'm8 7 2 5 6 3 6-3 2-5m-10 1h4l-2 2',
  },
} as const satisfies Record<Technology['id'], { outline: string; detail: string }>
