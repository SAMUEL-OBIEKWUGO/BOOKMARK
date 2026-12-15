import { useState } from 'react'
import bookmarkLogo from './asset/logo-bookmark.svg'
import heroIllustration from './asset/illustration-hero (1).svg'
import tabOne from './asset/illustration-features-tab-1.svg'
import tabTwo from './asset/illustration-features-tab-2.svg'
import tabThree from './asset/illustration-features-tab-3.svg'
import chromeLogo from './asset/logo-chrome.svg'
import firefoxLogo from './asset/logo-firefox.svg'
import operaLogo from './asset/logo-opera.svg'
import dots from './asset/bg-dots.svg'

const tabs = [
  {
    title: 'Simple Bookmarking',
    heading: 'Bookmark in one click',
    copy: 'Organize your bookmarks however you like. Our simple drag-and-drop interface gives you complete control over how you manage your favourite sites.',
    image: tabOne,
  },
  {
    title: 'Speedy Searching',
    heading: 'Intelligent search',
    copy: 'Our powerful search feature will help you find saved sites quickly and effortlessly, even across a growing collection.',
    image: tabTwo,
  },
  {
    title: 'Easy Sharing',
    heading: 'Share your bookmarks',
    copy: 'Share your bookmarks easily with family and friends. Create shareable lists and keep everyone on the same page.',
    image: tabThree,
  },
]

const faqs = [
  ['What is Bookmark?', 'Bookmark is a clean, simple way to organize and access all of your favourite websites from one place.'],
  ['How can I request a new browser?', 'Send us a message through the contact form below and tell us which browser you would like to see supported.'],
  ['Is there a mobile app?', 'The Bookmark experience is fully responsive in your mobile browser. Native apps are currently in development.'],
  ['What about other Chromium browsers?', 'We support Chromium-based browsers including Microsoft Edge and Brave, with more integrations coming soon.'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState(0)
  const [openFaq, setOpenFaq] = useState(0)
  const [email, setEmail] = useState('')
  const [formMessage, setFormMessage] = useState('')

  const submitEmail = (event) => {
    event.preventDefault()
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormMessage('Whoops, make sure it is a valid email.')
      return
    }
    setFormMessage('Thanks! You are on the list.')
    setEmail('')
  }

  return (
    <>
      <header className="site-header">
        <nav className="container nav" aria-label="Main navigation">
          <a href="#" className="brand" aria-label="Bookmark home">
            <img src={bookmarkLogo} alt="Bookmark" />
          </a>
          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span /><span /><span />
          </button>
          <div className={menuOpen ? 'nav-links is-open' : 'nav-links'}>
            <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
            <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <a className="nav-login" href="#download" onClick={() => setMenuOpen(false)}>Login</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero container">
          <div className="hero-content">
            <p className="eyebrow">Your links, beautifully organized</p>
            <h1>A simple bookmark manager</h1>
            <p className="hero-copy">A clean and simple interface to organize your favourite websites. Open a new browser tab and see your sites load instantly.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#download">Get it on Chrome</a>
              <a className="button button-secondary" href="#download">Get it on Firefox</a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-shape" />
            <img src={heroIllustration} alt="" />
          </div>
        </section>

        <section className="features section" id="features">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Everything in one place</p>
              <h2>Features</h2>
              <p>Our aim is to make it quick and easy for you to access your favourite websites. Your bookmarks sync between your devices.</p>
            </div>

            <div className="feature-tabs" role="tablist" aria-label="Bookmark features">
              {tabs.map((tab, index) => (
                <button
                  key={tab.title}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === index}
                  className={activeTab === index ? 'tab is-active' : 'tab'}
                  onClick={() => setActiveTab(index)}
                >
                  {tab.title}
                </button>
              ))}
            </div>

            <div className="feature-panel" role="tabpanel">
              <div className="feature-art" aria-hidden="true">
                <div className="feature-shape" />
                <img src={tabs[activeTab].image} alt="" />
              </div>
              <div className="feature-copy">
                <p className="eyebrow">Feature highlight</p>
                <h2>{tabs[activeTab].heading}</h2>
                <p>{tabs[activeTab].copy}</p>
                <a className="button button-primary" href="#pricing">More info</a>
              </div>
            </div>
          </div>
        </section>

        <section className="download section" id="download">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Available wherever you browse</p>
              <h2>Download the extension</h2>
              <p>We have more browsers in the pipeline. Please let us know if you would like us to prioritize a particular extension.</p>
            </div>
            <div className="browser-grid" id="pricing">
              {[
                ['Chrome', chromeLogo, 'Minimum version 62', 'chrome'],
                ['Firefox', firefoxLogo, 'Minimum version 55', 'firefox'],
                ['Opera', operaLogo, 'Minimum version 46', 'opera'],
              ].map(([name, logo, version, className], index) => (
                <article className={`browser-card ${className}`} key={name}>
                  <img className="browser-logo" src={logo} alt="" />
                  <h3>Add to {name}</h3>
                  <p>{version}</p>
                  <img className="browser-dots" src={dots} alt="" />
                  <button className="button button-primary" type="button">Add &amp; install extension</button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="faq section">
          <div className="container faq-container">
            <div className="section-heading">
              <p className="eyebrow">Need to know</p>
              <h2>Frequently asked questions</h2>
              <p>Here are some of our FAQs. If you have another question, feel free to email us.</p>
            </div>
            <div className="accordion">
              {faqs.map(([question, answer], index) => (
                <div className="accordion-item" key={question}>
                  <button
                    type="button"
                    aria-expanded={openFaq === index}
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  >
                    <span>{question}</span>
                    <span className="accordion-icon" aria-hidden="true">+</span>
                  </button>
                  {openFaq === index && <p className="accordion-answer">{answer}</p>}
                </div>
              ))}
            </div>
            <a className="button button-primary faq-button" href="mailto:hello@bookmark.com">More info</a>
          </div>
        </section>
      </main>

      <section className="signup" id="contact">
        <div className="container signup-inner">
          <p>35,000+ already joined</p>
          <h2>Stay up-to-date with what we’re doing</h2>
          <form onSubmit={submitEmail} noValidate>
            <div className={formMessage.includes('valid') ? 'email-field has-error' : 'email-field'}>
              <label className="sr-only" htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email address"
                aria-describedby="form-message"
              />
              {formMessage && <span id="form-message" role="status">{formMessage}</span>}
            </div>
            <button className="button button-contact" type="submit">Contact us</button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <a href="#" className="footer-brand" aria-label="Bookmark home">
            <img src={bookmarkLogo} alt="Bookmark" />
          </a>
          <div className="footer-links">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="social-links">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Twitter">t</a>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
