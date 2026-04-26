import { useState } from 'react'
import { useImmer } from 'use-immer'

const initialUserProfile = {
  name: '',
  email: 'email@example.com',
  contactDetails: {
    phone: '',
    address: '',
  },
  preferences: {
    newsletter: false,
    notifications: true,
  },
}

function UserProfileWithImmer() {
  const [userProfile, updateUserProfile] = useImmer(initialUserProfile)
  const [statusMessage, setStatusMessage] = useState('Profile ready for updates.')
  const [statusType, setStatusType] = useState('info')

  const updateBasicField = (field, value) => {
    updateUserProfile((draft) => {
      draft[field] = value
    })

    if (field === 'name') {
      if (value.trim()) {
        setStatusMessage('Profile updated.')
        setStatusType('success')
      } else {
        setStatusMessage('Name is empty.')
        setStatusType('warning')
      }
      return
    }

    setStatusMessage('Profile updated.')
    setStatusType('success')
  }

  const updateContactDetails = (field, value) => {
    updateUserProfile((draft) => {
      draft.contactDetails[field] = value
    })

    if (field === 'phone' && value.trim().length > 0 && value.trim().length < 7) {
      setStatusMessage('Phone number looks short.')
      setStatusType('warning')
      return
    }

    setStatusMessage('Profile updated.')
    setStatusType('success')
  }

  const updatePreference = (field, value) => {
    updateUserProfile((draft) => {
      draft.preferences[field] = value
    })

    if (field === 'newsletter') {
      setStatusMessage('Newsletter preference changed.')
      setStatusType('info')
      return
    }

    setStatusMessage('Notification preference changed.')
    setStatusType('info')
  }

  return (
    <div className="page-shell">
      <header className="topbar">
        <p className="brand">User Profile Editor</p>
      </header>

      <main className="profile-page">
        <section className="hero-row span-12">
          <h1>User Profile With Immer</h1>
          <p className="subtitle">
            Keep your form and nested state in sync with clean draft-style updates.
          </p>
        </section>

        <section id="profile" className="card profile-card span-5">
          <p className="section-kicker">Form</p>
          <h2>Profile Details</h2>
          <form className="profile-form" onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              value={userProfile.name}
              onChange={(event) => updateBasicField('name', event.target.value)}
              placeholder="Enter your name"
            />

            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={userProfile.email}
              onChange={(event) => updateBasicField('email', event.target.value)}
              placeholder="email@example.com"
            />

            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              type="text"
              value={userProfile.contactDetails.phone}
              onChange={(event) => updateContactDetails('phone', event.target.value)}
              placeholder="206-555-1234"
            />

            <label htmlFor="address">Address</label>
            <textarea
              id="address"
              value={userProfile.contactDetails.address}
              onChange={(event) => updateContactDetails('address', event.target.value)}
              placeholder="Seattle, WA"
              rows={4}
            />
            <p className="input-hint">
              {userProfile.contactDetails.address.length > 70
                ? 'Long address captured successfully.'
                : 'Tip: long address input should still render cleanly.'}
            </p>
          </form>
        </section>

        <section id="preferences" className="card preference-card span-3">
          <p className="section-kicker">Settings</p>
          <h2>Preferences</h2>
          <p className="section-note">Manage communication settings and see update feedback.</p>

          <label className="checkbox-row" htmlFor="newsletter">
            <input
              id="newsletter"
              type="checkbox"
              checked={userProfile.preferences.newsletter}
              onChange={(event) => updatePreference('newsletter', event.target.checked)}
            />
            Subscribe to newsletter
          </label>

          <label className="checkbox-row" htmlFor="notifications">
            <input
              id="notifications"
              type="checkbox"
              checked={userProfile.preferences.notifications}
              onChange={(event) => updatePreference('notifications', event.target.checked)}
            />
            Enable notifications
          </label>

          <p className={`status-message ${statusType}`}>Status: {statusMessage}</p>
        </section>

        <section id="state-preview" className="card state-card span-4">
          <p className="section-kicker">Output</p>
          <h2>Live userProfile state</h2>
          <pre>{JSON.stringify(userProfile, null, 2)}</pre>
        </section>
      </main>
    </div>
  )
}

export default UserProfileWithImmer