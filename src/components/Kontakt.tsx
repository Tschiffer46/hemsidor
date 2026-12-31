import { useState, FormEvent } from 'react'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

export default function Kontakt() {
  const [status, setStatus] = useState<FormStatus>('idle')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('submitting')
    const form = e.currentTarget
    const data = new FormData(form)

    try {
      const response = await fetch('https://formspree.io/f/xreawgqr', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (response.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="section contact" id="kontakt">
      <div className="wrap contact-grid">
        <div className="stack">
          <h2>Hör gärna av dig</h2>
          <p className="lead">Berätta kort vad du behöver. Vi svarar normalt inom 24 timmar.</p>
        </div>

        {status === 'success' ? (
          <div className="form">
            <h3>Tack för ditt meddelande.</h3>
            <p>Vi återkommer till dig inom 24 timmar.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="form">
            <label>
              <span>Namn *</span>
              <input
                id="namn"
                name="namn"
                type="text"
                required
                placeholder="Ditt namn"
              />
            </label>
            <label>
              <span>Företag</span>
              <input
                id="foretag"
                name="foretag"
                type="text"
                placeholder="Ditt företag"
              />
            </label>
            <label>
              <span>E-post *</span>
              <input
                id="epost"
                name="epost"
                type="email"
                required
                placeholder="din@epost.se"
              />
            </label>
            <label>
              <span>Telefon</span>
              <input
                id="telefon"
                name="telefon"
                type="tel"
                placeholder="070-000 00 00"
              />
            </label>
            <label>
              <span>Meddelande *</span>
              <textarea
                id="meddelande"
                name="meddelande"
                required
                rows={5}
                className="resize-y"
                placeholder="Berätta om din verksamhet och vad du behöver..."
              />
            </label>

            {status === 'error' && (
              <p className="form-error">
                Något gick fel. Försök igen om en liten stund.
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="button"
            >
              {status === 'submitting' ? 'Skickar...' : 'Skicka meddelande'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
