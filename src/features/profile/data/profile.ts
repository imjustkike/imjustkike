export const profile = {
  name: 'Kike García',
  stack: {
    languages: [
      { id: 'typescript', name: 'TypeScript', logo: 'typescript.svg' },
      { id: 'javascript', name: 'JavaScript', logo: 'javascript.svg' },
    ],
    interfaces: [
      { id: 'react', name: 'React', logo: 'react.svg' },
      { id: 'react_native', name: 'React Native', logo: 'react.svg' },
      { id: 'expo', name: 'Expo', logo: 'expo.svg' },
      { id: 'tauri', name: 'Tauri', logo: 'tauri.svg' },
    ],
    services: [
      { id: 'node', name: 'Node.js', logo: 'node.svg' },
      { id: 'postgres', name: 'PostgreSQL', logo: 'postgres.svg' },
      { id: 'firebase', name: 'Firebase', logo: 'firebase.svg' },
      { id: 'firestore', name: 'Firestore', logo: 'firestore.svg' },
      { id: 'functions', name: 'Cloud Functions', logo: 'functions.svg' },
    ],
    ai: [
      { id: 'antigravity', name: 'Antigravity', logo: 'antigravity.png' },
      { id: 'codex', name: 'Codex', logo: 'codex.png' },
      { id: 'claude_code', name: 'Claude Code', logo: 'claude_code.svg' },
      { id: 'gentle_shell', name: 'Gentle Shell', logo: 'gentle_shell.png' },
    ],
  },
} as const
export type StackGroup = keyof typeof profile.stack
export type Technology = (typeof profile.stack)[StackGroup][number]
export const stack_groups = Object.keys(profile.stack) as StackGroup[]
