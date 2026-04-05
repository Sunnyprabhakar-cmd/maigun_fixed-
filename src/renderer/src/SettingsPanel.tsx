import React from 'react'
import type { Settings } from './types'

type SettingsPanelProps = {
  settings: Settings
  setSettings: (value: Settings) => void
  newSender: string
  setNewSender: (value: string) => void
  setActionMessage: (value: string) => void
  saveSettings: () => Promise<void>
  docTitle: string
  docLines: string[]
}

export function SettingsPanel(props: SettingsPanelProps) {
  return (
    <section className="card">
      <h2>Settings</h2>
      <div className="grid">
        <div><label>App username</label><input value={props.settings.appUsername} onChange={(event) => props.setSettings({ ...props.settings, appUsername: event.target.value })} /></div>
        <div><label>App password</label><input type="password" value={props.settings.appPassword} onChange={(event) => props.setSettings({ ...props.settings, appPassword: event.target.value })} /></div>
        <div><label>Mailgun API key</label><input type="password" value={props.settings.mailgunApiKey} onChange={(event) => props.setSettings({ ...props.settings, mailgunApiKey: event.target.value })} placeholder="key-xxxxxxxx" /></div>
        <div><label>Mailgun domain</label><input value={props.settings.mailgunDomain} onChange={(event) => props.setSettings({ ...props.settings, mailgunDomain: event.target.value })} placeholder="mg.example.com" /></div>
        <div><label>Default reply-to</label><input value={props.settings.defaultReplyTo} onChange={(event) => props.setSettings({ ...props.settings, defaultReplyTo: event.target.value })} placeholder="support@example.com" /></div>
        <div><label>Throttle per minute</label><input type="number" min={1} value={props.settings.throttlePerMinute} onChange={(event) => props.setSettings({ ...props.settings, throttlePerMinute: Math.max(1, Number(event.target.value) || 1) })} /></div>
        <div><label>Retry attempts</label><input type="number" min={1} value={props.settings.retryAttempts} onChange={(event) => props.setSettings({ ...props.settings, retryAttempts: Math.max(1, Number(event.target.value) || 1) })} /></div>
        <div>
          <label>Add sender profile</label>
          <div className="row">
            <input value={props.newSender} onChange={(event) => props.setNewSender(event.target.value)} placeholder="sales@domain.com" />
            <button className="button secondary" onClick={() => {
              const candidate = props.newSender.trim()
              if (!candidate) {
                props.setActionMessage('Please enter a sender email first.')
                return
              }
              if (!props.settings.senderEmails.includes(candidate)) {
                props.setSettings({ ...props.settings, senderEmails: [...props.settings.senderEmails, candidate] })
                props.setActionMessage(`Sender added: ${candidate}`)
              } else {
                props.setActionMessage('Sender already exists.')
              }
              props.setNewSender('')
            }}>Add</button>
          </div>
          <div className="row wrap" style={{ marginTop: 8 }}>
            {props.settings.senderEmails.map((sender: string) => (
              <button key={sender} className="button secondary" onClick={() => {
                props.setSettings({
                  ...props.settings,
                  senderEmails: props.settings.senderEmails.filter((item: string) => item !== sender)
                })
                props.setActionMessage(`Sender removed: ${sender}`)
              }}>{sender} x</button>
            ))}
          </div>
        </div>
      </div>
      <div className="card" style={{ marginTop: 12 }}>
        <h3>Send mode</h3>
        <div className="muted" style={{ marginBottom: 8 }}>If the packaged app cannot reach a hosted backend, it falls back to local Mailgun sending inside the desktop app.</div>
        <div className="muted">For that local mode to work on a fresh Mac install, fill in Mailgun API key and Mailgun domain here, then save settings.</div>
      </div>
      <div className="row wrap" style={{ marginTop: 12 }}>
        <button className="button" onClick={() => void props.saveSettings()}>Save settings</button>
      </div>
      <div className="card" style={{ marginTop: 12 }}>
        <h3>{props.docTitle}</h3>
        {props.docLines.map((line) => <div key={line} className="muted" style={{ marginBottom: 8 }}>{line}</div>)}
      </div>
    </section>
  )
}
