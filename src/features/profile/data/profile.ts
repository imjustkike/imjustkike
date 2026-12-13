export const profile = {
  name: 'Kike García',
  stack: {
    languages: [
      { id: 'typescript', name: 'TypeScript' },
      { id: 'javascript', name: 'JavaScript' },
    ],
    interfaces: [
      { id: 'react', name: 'React' },
      { id: 'react_native', name: 'React Native' },
      { id: 'expo', name: 'Expo' },
      { id: 'tauri', name: 'Tauri' },
    ],
    services: [
      { id: 'node', name: 'Node.js' },
      { id: 'postgres', name: 'PostgreSQL' },
      { id: 'firebase', name: 'Firebase' },
      { id: 'firestore', name: 'Firestore' },
      { id: 'functions', name: 'Cloud Functions' },
    ],
    ai: [
      { id: 'antigravity', name: 'Antigravity' },
      { id: 'codex', name: 'Codex' },
      { id: 'claude_code', name: 'Claude Code' },
      { id: 'gentle_shell', name: 'Gentle Shell' },
    ],
  },
} as const
export type StackGroup = keyof typeof profile.stack
export type Technology = (typeof profile.stack)[StackGroup][number]
export const stack_groups = Object.keys(profile.stack) as StackGroup[]
