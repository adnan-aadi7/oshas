import { useEffect, useState } from 'react'
import { ArrowRight, Check, Mail, Phone } from 'lucide-react'
import { verifyCertificate } from './data/certificates'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [fullName, setFullName] = useState('Adnan Haider')
  const [certificateNumber, setCertificateNumber] = useState('8135888')
  const [verifiedRecord, setVerifiedRecord] = useState(null)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const queryName = params.get('name') || 'Adnan Haider'
    const queryCert = params.get('cert') || '8135888'
    setFullName(queryName)
    setCertificateNumber(queryCert)
    const match = verifyCertificate(queryName, queryCert)
    setVerifiedRecord(match)
    setNotFound(!match)
  }, [])

  const handleVerifySubmit = (e) => {
    e.preventDefault()
    const match = verifyCertificate(fullName, certificateNumber)
    if (match) {
      setVerifiedRecord(match)
      setNotFound(false)
    } else {
      setVerifiedRecord(null)
      setNotFound(true)
    }
  }

  const handleVerifyAnother = () => {
    setVerifiedRecord(null)
    setNotFound(false)
    setFullName('')
    setCertificateNumber('')
  }

  return (
    <div id="top">
      {/* Top Utility Bar */}
      <header className="top-bar">
        <div className="top-bar-inner">
          <a href="mailto:info@oshas.us" className="top-bar-link">
            <Mail size={19} strokeWidth={2} />
            <span>info@oshas.us</span>
          </a>
          <a href="tel:+13022041194" className="top-bar-link">
            <Phone size={17} strokeWidth={2} />
            <span>+1 (302) 204-1194</span>
          </a>
        </div>
      </header>

      {/* Exact Hero Banner */}
      <section className="hero-banner" aria-label="Verification Portal Banner">
        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="menu-bar" />
          <span className="menu-bar" />
          <span className="menu-bar" />
        </button>
        <img
          src="/hero-banner.png"
          alt="Verification Portal"
          className="hero-banner-img"
        />
      </section>

      {/* Navigation Drawer */}
      {menuOpen && (
        <nav className="nav-drawer" aria-label="Main Navigation">
          <div className="nav-drawer-inner">
            <a href="#top" className="nav-link">
              About Us
            </a>
            <a href="#verify-certificate" className="nav-link active">
              Verification
            </a>
            <a href="#qualifications" className="nav-link">
              Qualifications
            </a>
            <a href="mailto:info@oshas.us" className="nav-link">
              Contact Us
            </a>
          </div>
        </nav>
      )}

      {/* Main Content */}
      <main className="main-content">
        <section id="verify-certificate" className="intro-section">
          <h1 className="section-heading-gold">Verify Your Certificate</h1>
          <p className="intro-text">
            OSHAS regularly receives requests from employers, recruitment
            agencies, Higher Education institutions, and other organizations to
            confirm that an individual holds a OSHAS qualification. It is
            important to OSHAS that organizations can validate qualifications so
            that you can maintain workplace safety. We take all reports of
            fraudulent Certificates and Parchments very seriously, and we advise
            all students to keep these documents secure to prevent fraud.
          </p>
        </section>

        <section className="info-block">
          <h2 className="section-heading-navy">Qr Code</h2>
          <p className="info-text">
            All Certificates and Parchments issued by OSHAS following
            examinations will include a QR code in the bottom. This code can be
            scanned with a smart phone to verify its authenticity.
          </p>
        </section>

        <section className="info-block">
          <h2 className="section-heading-navy">Online Verification</h2>
          <p className="info-text">
            Using our free self-service verification platform, you can validate
            all Certificates and Parchments issued by OSHAS.
          </p>
        </section>

        <section className="info-block">
          <h2 className="section-heading-navy">
            Directly submit a request to OSHAS
          </h2>
          <p className="info-text">
            If you have a copy of OSHAS qualification parchment, we can verify
            through info@oshas.us
          </p>
        </section>

        {/* Verification Form / Verified Result */}
        {verifiedRecord ? (
          <section className="portal-fields" aria-label="Verified Certificate">
            <div className="field-group">
              <label htmlFor="v-fullname" className="field-label">
                Full Name
              </label>
              <input
                id="v-fullname"
                type="text"
                className="field-input"
                value={verifiedRecord.fullName}
                readOnly
                tabIndex={-1}
              />
            </div>

            <div className="field-group">
              <label htmlFor="v-certno" className="field-label">
                Certificate No
              </label>
              <input
                id="v-certno"
                type="text"
                className="field-input"
                value={verifiedRecord.certificateNumber}
                readOnly
                tabIndex={-1}
              />
            </div>

            <div className="field-group-spaced">
              <label htmlFor="v-course" className="field-label">
                Course Name
              </label>
              <input
                id="v-course"
                type="text"
                className="field-input"
                value={verifiedRecord.courseName}
                readOnly
                tabIndex={-1}
              />
            </div>

            <div className="field-group">
              <label htmlFor="v-date" className="field-label">
                Date
              </label>
              <input
                id="v-date"
                type="text"
                className="field-input"
                value={verifiedRecord.date}
                readOnly
                tabIndex={-1}
              />
            </div>

            <div className="field-group-spaced">
              <label htmlFor="v-atp" className="field-label">
                ATP
              </label>
              <input
                id="v-atp"
                type="text"
                className="field-input"
                value={verifiedRecord.atp}
                readOnly
                tabIndex={-1}
              />
            </div>

            <div className="verified-status" role="status">
              <h3 className="verified-heading">Your Certificate is Verified</h3>
              <div className="verified-circle" aria-hidden="true">
                <Check size={52} strokeWidth={3.5} />
              </div>
              <button
                type="button"
                className="verify-another-btn"
                onClick={handleVerifyAnother}
              >
                <ArrowRight size={15} />
                <span>Verify another Certificate</span>
              </button>
            </div>
          </section>
        ) : (
          <form className="portal-fields" onSubmit={handleVerifySubmit}>
            <div className="field-group">
              <label htmlFor="fullName" className="field-label">
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                className="field-input"
                placeholder="Enter Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="certificateNo" className="field-label">
                Certificate No
              </label>
              <input
                id="certificateNo"
                type="text"
                className="field-input"
                placeholder="Enter Certificate No"
                value={certificateNumber}
                onChange={(e) => setCertificateNumber(e.target.value)}
                required
              />
            </div>

            <div className="submit-row">
              <button type="submit" className="btn-verify">
                Verify Certificate
              </button>
            </div>

            {notFound && (
              <div className="not-found-box" role="alert">
                No matching certificate found. Please check the Full Name and
                Certificate No, or contact{' '}
                <a
                  href="mailto:info@oshas.us"
                  style={{ textDecoration: 'underline', fontWeight: 600 }}
                >
                  info@oshas.us
                </a>
                .
              </div>
            )}
          </form>
        )}
      </main>

      {/* Exact OSHAS Footer */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <div className="footer-brand-lockup">
              <div className="footer-globe-col">
                <svg
                  width="54"
                  height="54"
                  viewBox="0 0 64 64"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="32" cy="32" r="28" fill="#FFFFFF" />
                  <path
                    d="M12 24C22 20 42 20 52 24M10 38C22 34 42 34 54 38M26 6C20 22 20 42 26 58M38 6C44 22 44 42 38 58M16 14L48 50M48 14L16 50"
                    stroke="#082F7A"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <circle cx="22" cy="22" r="3.2" fill="#082F7A" />
                  <circle cx="42" cy="22" r="3.2" fill="#082F7A" />
                  <circle cx="32" cy="35" r="3.4" fill="#082F7A" />
                  <circle cx="20" cy="42" r="3.2" fill="#082F7A" />
                  <circle cx="44" cy="42" r="3.2" fill="#082F7A" />
                </svg>
                <span className="footer-oshas-word">OSHAS</span>
              </div>
              <div className="footer-divider" />
              <div className="footer-org-name">
                OCCUPATIONAL
                <br />
                SAFETY &amp; HEALTH
                <br />
                AMERICAN SOCIETY
              </div>
            </div>
            <p className="footer-desc">
              OSHAS offers different qualifications of safety, health and
              lowering incident rates for workers.
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Company Info</h3>
            <ul className="footer-list">
              <li>
                <a href="#top">About Us</a>
              </li>
              <li>
                <a href="mailto:info@oshas.us">Contact Us</a>
              </li>
              <li>
                <a href="#top">Become A partner</a>
              </li>
              <li>
                <a href="#top">Member Benefits</a>
              </li>
              <li>
                <a href="#verify-certificate">Verification</a>
              </li>
              <li>
                <a href="#top">Blog</a>
              </li>
            </ul>
          </div>

          <div id="qualifications">
            <h3 className="footer-heading">Qualifications</h3>
            <ul className="footer-list">
              <li>
                <a href="#qualifications">
                  Oshas 10 Hours General Industry Standards
                </a>
              </li>
              <li>
                <a href="#qualifications">
                  Oshas 30 Hours General Industry Standards
                </a>
              </li>
              <li>
                <a href="#qualifications">Oshas 48 Hours OSH Manager</a>
              </li>
              <li>
                <a href="#qualifications">
                  Oshas 56 Hours OSH Train the Trainer
                </a>
              </li>
              <li>
                <a href="#qualifications">Oshas 132 Hours OSH Professional</a>
              </li>
              <li>
                <a href="#qualifications">
                  Oshas 8 Hours HAZWOPER Refresher Training
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Get in Touch</h3>
            <p className="footer-desc">
              With supporting text below as a natural lead-in to additional
              content
            </p>
            <div className="footer-social-row">
              <a
                href="#top"
                className="social-circle"
                aria-label="LinkedIn"
              >
                in
              </a>
              <a
                href="#top"
                className="social-circle"
                aria-label="Instagram"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#082F7A"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="#082F7A" />
                </svg>
              </a>
            </div>
            <p className="footer-established">Established in 2007</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
