import { useState } from 'react'

import { contact } from '../../data/contact'
import './contact_bar.css'

type CopyState = 'idle' | 'copied' | 'failed'

export function ContactBar() {
  const [copy_state, set_copy_state] = useState<CopyState>('idle')

  async function copy_email() {
    try {
      await navigator.clipboard.writeText(contact.email)
      set_copy_state('copied')
    } catch {
      set_copy_state('failed')
    }
  }

  return (
    <footer className="contact_bar">
      <div className="email_group">
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <button
          type="button"
          onClick={copy_email}
          aria-label="Copy email address"
          title="Copy email address"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <rect x="8" y="8" width="13" height="13" rx="2" />
            <path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1" />
          </svg>
        </button>
        <span role="status">
          {copy_state === 'copied' && 'Copied!'}
          {copy_state === 'failed' && 'Select the address to copy it manually.'}
        </span>
      </div>
      <nav aria-label="Social profiles">
        {contact.links.map(({ label, url }) => (
          <a href={url} key={url}>
            {label} <span aria-hidden="true">↗</span>
          </a>
        ))}
      </nav>
    </footer>
  )
}
