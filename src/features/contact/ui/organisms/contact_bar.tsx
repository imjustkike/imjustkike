import { useState } from 'react'

import type { Messages } from '@shared/i18n/messages'
import { Icon } from '@shared/ui/atoms/icon'

import { contact } from '../../data/contact'
import './contact_bar.css'

type CopyState = 'idle' | 'copied' | 'failed'

export function ContactBar({
  labels,
  contact_url,
}: {
  labels: Messages['contact']
  contact_url: string | null
}) {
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
    <footer id="contact" className="contact_bar">
      <div className="closing micro">
        <p>
          {contact_url ? labels.prompt : <a href={'mailto:' + contact.email}>{contact.email}</a>}
        </p>
        <a href="#top">
          {labels.back} <Icon name="north_east" />
        </a>
      </div>
      {contact_url && (
        <>
          <h2>
            <a href={contact_url}>
              {labels.action}
              <Icon name="north_east" size={120} />
            </a>
          </h2>
          <div className="links">
            <div className="email_group">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <button
                type="button"
                onClick={copy_email}
                aria-label={labels.copy}
                title={labels.copy}
              >
                <Icon name={copy_state === 'copied' ? 'check' : 'content_copy'} />
              </button>
              <span role="status">
                {copy_state === 'copied' && labels.copied}
                {copy_state === 'failed' && labels.failed}
              </span>
            </div>
            <nav aria-label={labels.social}>
              {contact.links.map(({ label, url }) => (
                <a href={url} target="_blank" rel="noopener noreferrer" key={url}>
                  {label} <Icon name="north_east" />
                </a>
              ))}
            </nav>
          </div>
        </>
      )}
      <div data-motion="signature" className="sign_off" aria-hidden="true"></div>
    </footer>
  )
}
