
import { useState } from 'react'
import {
  Menu,
  X,
  Search,
  Heart,
  ArrowRight,
  HandHeart,
  ShieldCheck,
  GraduationCap,
  House,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react'

import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="website">

      {/* NAVBAR */}
      <header className="navbar">
        <div className="nav-container">

          <a href="#home" className="brand" onClick={closeMenu}>
            <span className="brand-icon">
              <Heart size={29} strokeWidth={2.5} />
            </span>
            <span>HopeBridge <strong>AI</strong></span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <nav className={menuOpen ? 'nav-links active' : 'nav-links'}>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#programs" onClick={closeMenu}>Programs</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </nav>

          <div className="nav-actions">
            <button className="search-btn" aria-label="Search">
              <Search size={21} />
            </button>

            <a href="/login" className="login-btn">Login</a>

            <a href="/signup" className="signup-btn">Sign Up</a>
          </div>

        </div>
      </header>

      <main>

        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div className="hero-overlay"></div>

          <div className="hero-container">
            <div className="hero-content">

              <span className="hero-tag">
                <Heart size={16} fill="currentColor" />
                Together We Can Make A Difference
              </span>

              <h1>
                Give Hope,
                <br />
                Build Brighter
                <br />
                <span>Futures.</span>
              </h1>

              <p>
                Support orphan children and help them build
                a better tomorrow. Every small contribution
                can create a big difference.
              </p>

              <div className="hero-buttons">
                <a href="/donate" className="primary-btn">
                  Donate Now
                  <Heart size={18} />
                </a>

                <a href="/signup" className="secondary-btn">
                  Become a Volunteer
                  <ArrowRight size={18} />
                </a>
              </div>

              <div className="hero-trust">
                <ShieldCheck size={19} />
                <span>
                  Making a difference through compassion and care
                </span>
              </div>

            </div>
          </div>

          <div className="hero-bottom">
            <span>Hope for every child. A future for everyone.</span>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="about-section section-padding" id="about">
          <div className="section-container">

            <div className="about-grid">

              <div className="about-image">
                <img
                  src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=85"
                  alt="Children supporting each other"
                />

                <div className="image-badge">
                  <Heart size={22} fill="currentColor" />
                  <div>
                    <strong>Give Hope</strong>
                    <span>Change Lives</span>
                  </div>
                </div>
              </div>

              <div className="about-content">
                <span className="section-label">
                  ABOUT HOPEBRIDGE AI
                </span>

                <h2>
                  Every Child Deserves
                  <span> A Brighter Future</span>
                </h2>

                <p>
                  HopeBridge AI is a platform designed to support
                  orphanages, manage donations and connect people
                  who want to make a positive difference in
                  children's lives.
                </p>

                <p>
                  Our mission is to make orphanage management
                  more organized, transparent and accessible.
                </p>

                <a href="#programs" className="text-link">
                  Explore Our Programs <ArrowRight size={18} />
                </a>
              </div>

            </div>
          </div>
        </section>

        {/* PROGRAMS SECTION */}
        <section
          className="programs-section section-padding"
          id="programs"
        >
          <div className="section-container">

            <div className="section-heading">
              <span className="section-label">WHAT WE DO</span>
              <h2>Our Programs</h2>
              <p>
                Helping children through care, education and
                community support.
              </p>
            </div>

            <div className="program-grid">

              <article className="program-card">
                <div className="program-icon blue">
                  <House size={30} />
                </div>
                <h3>Orphanage Management</h3>
                <p>
                  Helping orphanages manage their information
                  and provide better care for children.
                </p>
                <a href="#contact">
                  Learn More <ArrowRight size={16} />
                </a>
              </article>

              <article className="program-card">
                <div className="program-icon green">
                  <HandHeart size={30} />
                </div>
                <h3>Donation Support</h3>
                <p>
                  Connecting generous donors with orphanages
                  that need support and resources.
                </p>
                <a href="/signup">
                  Learn More <ArrowRight size={16} />
                </a>
              </article>

              <article className="program-card">
                <div className="program-icon orange">
                  <GraduationCap size={30} />
                </div>
                <h3>Education & Care</h3>
                <p>
                  Supporting children's education, wellbeing
                  and opportunities for a better future.
                </p>
                <a href="#contact">
                  Learn More <ArrowRight size={16} />
                </a>
              </article>

            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="cta-section">
          <div className="section-container cta-content">
            <div>
              <span>BE PART OF THE CHANGE</span>
              <h2>Small Acts Can Create Big Changes.</h2>
              <p>
                Join us in building a brighter future for
                children who need our support.
              </p>
            </div>

            <a href="/signup" className="cta-button">
              Join Our Community <ArrowRight size={18} />
            </a>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer" id="contact">
        <div className="section-container">

          <div className="footer-grid">

            <div className="footer-about">
              <a href="#home" className="brand footer-brand">
                <span className="brand-icon">
                  <Heart size={27} />
                </span>
                <span>HopeBridge <strong>AI</strong></span>
              </a>

              <p>
                Giving hope, creating opportunities and building
                brighter futures for orphan children.
              </p>

              <div className="social-links">
                <a href="#contact" aria-label="Facebook">f</a>
                <a href="#contact" aria-label="Instagram">◎</a>
              </div>
            </div>

            <div>
              <h3>Quick Links</h3>
              <a href="#home">Home</a>
              <a href="#about">About Us</a>
              <a href="#programs">Our Programs</a>
              <a href="/signup">Join Us</a>
            </div>

            <div>
              <h3>Contact Us</h3>
              <p><MapPin size={17} /> Pakistan</p>
              <p><Mail size={17} /> info@hopebridgeai.com</p>
              <p>
                <Phone size={17} />
                Contact information coming soon
              </p>
            </div>

          </div>

          <div className="footer-bottom">
            <p>© 2026 HopeBridge AI. All rights reserved.</p>
            <p>Made with care for a brighter future.</p>
          </div>

        </div>
      </footer>

    </div>
  )
}

export default App
