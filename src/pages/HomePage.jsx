import { useNavigate } from 'react-router-dom'

const HomePage = () => {
  const navigate = useNavigate()

  return (
    <div className="home-page">
      <section className="landing-hero">
        <div className="landing-copy">
          <span className="hero-badge">Serving Mangalore</span>
          <h1>Healthcare booking for trusted Mangalore hospitals.</h1>
          <p>Find care at five partner hospitals with a clean, local booking experience.</p>

          <div className="hero-actions">
            <div
              className="hero-logo"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '0.95rem',
                fontWeight: 700,
                padding: '12px 16px',
                borderRadius: '18px',
                background: 'rgba(59, 130, 246, 0.08)',
                color: 'var(--primary-strong)',
                cursor: 'default',
              }}
            >
              <span style={{
                width: '32px',
                height: '32px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                background: 'var(--primary)',
                color: '#fff',
                fontSize: '0.9rem',
              }}>
                MC
              </span>
              <span>MediConnect</span>
            </div>
            <button className="outline-btn" type="button" onClick={() => navigate('/appointments')}>Book Appointment</button>
          </div>
        </div>

        <div className="landing-visual">
          <div className="visual-ring visual-ring-large" />
          <div className="visual-ring visual-ring-small" />

          <div className="visual-card visual-card-hospital">
            <div className="visual-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 10V7a1 1 0 011-1h12a1 1 0 011 1v3" />
                <path d="M5 10h14v9a1 1 0 01-1 1H6a1 1 0 01-1-1v-9z" />
                <path d="M9 16h6M12 13v6" />
              </svg>
            </div>
            <p>Hospital network</p>
          </div>

          <div className="visual-card visual-card-calendar">
            <div className="visual-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 4h12v4H6z" />
                <path d="M5 8h14v10a1 1 0 01-1 1H6a1 1 0 01-1-1V8z" />
                <path d="M8 12h8M8 15h8" />
              </svg>
            </div>
            <p>Simple scheduling</p>
          </div>

          <div className="visual-card visual-card-shield">
            <div className="visual-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3l7 4v4.5c0 4.2-2.8 8-7 9-4.2-1-7-4.8-7-9V7l7-4z" />
                <path d="M9 12h6M12 9v6" />
              </svg>
            </div>
            <p>Secure care</p>
          </div>

          <div className="visual-card visual-card-cross">
            <div className="visual-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v8M8 12h8" />
              </svg>
            </div>
            <p>Trusted support</p>
          </div>

          <div className="visual-connection" />
        </div>
      </section>

      <section className="logos-strip">
        <div className="strip-header">
          <span className="strip-label">Partner hospitals</span>
          <p>Five leading hospitals in Mangalore, available on one polished platform.</p>
        </div>

        <div className="strip-list">
          <div className="strip-item">K.S. Hegde Hospital</div>
          <div className="strip-item">Yenepoya Hospital</div>
          <div className="strip-item">Father Muller Hospital</div>
          <div className="strip-item">KMC Hospital</div>
          <div className="strip-item">Wenlock Hospital</div>
        </div>
      </section>

      <section className="features-section">
        <div className="section-header">
          <h2>Why choose MediConnect</h2>
          <p>A premium local healthcare platform for Mangalore’s hospital network.</p>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-icon">+</div>
            <h3>Hospital-first booking</h3>
            <p>Start with the hospital, then choose specialists and services within Mangalore.</p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">⌚</div>
            <h3>Fast appointment flow</h3>
            <p>Book care quickly with a modern, streamlined experience.</p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">✔</div>
            <h3>Verified local partners</h3>
            <p>Work with five trusted hospitals from one secure platform.</p>
          </article>
        </div>
      </section>

      <section className="steps-section">
        <div className="section-header">
          <h2>How it works</h2>
          <p>Four simple steps to schedule local care.</p>
        </div>

        <div className="steps-grid">
          <article className="step-card">
            <div className="step-number">1</div>
            <h3>Select a hospital</h3>
            <p>Choose from five verified Mangalore partners.</p>
          </article>

          <article className="step-card">
            <div className="step-number">2</div>
            <h3>Pick your service</h3>
            <p>Find the right department or specialist for your need.</p>
          </article>

          <article className="step-card">
            <div className="step-number">3</div>
            <h3>Choose a slot</h3>
            <p>Book a convenient appointment time in one step.</p>
          </article>

          <article className="step-card">
            <div className="step-number">4</div>
            <h3>Confirm care</h3>
            <p>Receive booking details and manage your visit with ease.</p>
          </article>
        </div>
      </section>
    </div>
  )
}

export default HomePage;
