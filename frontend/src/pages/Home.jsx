import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { useTheme } from '../contexts/ThemeContext';
import { createRotatingText, launchConfetti } from '../animations';

export function Home() {
  const { playSound } = useTheme();
  const [professionText, setProfessionText] = useState('Therapists');

  useEffect(() => {
    const professions = ['Therapists', 'Psychiatrists', 'Psychologists', 'Counselors'];
    
    // Use the new animation module
    const cleanup = createRotatingText(professions, 3000, setProfessionText);

    return cleanup;
  }, []);

  return (
    <>
      <main>
        {/* Hero Section */}
        <section className="hero-section" id="hero">
          <div className="container">
            <div className="hero-content">
              <h1>
                ADHD friendly <span id="profession-text" className="typing-text">{professionText}</span><br />
                <span className="second-line">that <i>actually</i> get your ADHD</span>
              </h1>
              <p>Crowdsourced by the thriving ADHD community in India</p>
              <div className="hero-cta">
                <Link 
                  to="/find-expert" 
                  className="action-btn primary" 
                  onClick={() => {
                    playSound('click');
                    launchConfetti({ particleCount: 50, spread: 60 });
                  }}
                >
                  <i className='bx bx-search-alt'></i>
                  <span>Find an Expert</span>
                </Link>
                <Link to="/add-psych" className="action-btn secondary" onClick={() => playSound('click')}>
                  <i className='bx bx-plus-circle'></i>
                  <span>Add an Expert</span>
                </Link>
              </div>
            </div>
          </div>
          <div className="hero-blob"></div>
          <div className="hero-pattern"></div>
        </section>

        {/* Features Section */}
        <section style={{ 
          padding: 'var(--space-16) 0', 
          backgroundColor: 'var(--bg-surface)' 
        }}>
          <div className="container">
            <div className="section-title-wrap" style={{ marginBottom: 'var(--space-12)' }}>
              <h2 style={{ textAlign: 'center' }}>Why ADHD Friendly Psychs?</h2>
            </div>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
              gap: 'var(--space-8)' 
            }}>
              <div style={{ textAlign: 'center', padding: 'var(--space-6)' }}>
                <div style={{ fontSize: '48px', marginBottom: 'var(--space-4)' }}>🎯</div>
                <h3 style={{ marginBottom: 'var(--space-2)' }}>ADHD-Specialized</h3>
                <p style={{ color: 'var(--text-secondary)' }}>
                  Find professionals who truly understand ADHD and neurodivergent minds
                </p>
              </div>
              <div style={{ textAlign: 'center', padding: 'var(--space-6)' }}>
                <div style={{ fontSize: '48px', marginBottom: 'var(--space-4)' }}>🤝</div>
                <h3 style={{ marginBottom: 'var(--space-2)' }}>Community-Driven</h3>
                <p style={{ color: 'var(--text-secondary)' }}>
                  Real reviews from real people in the Indian ADHD community
                </p>
              </div>
              <div style={{ textAlign: 'center', padding: 'var(--space-6)' }}>
                <div style={{ fontSize: '48px', marginBottom: 'var(--space-4)' }}>💜</div>
                <h3 style={{ marginBottom: 'var(--space-2)' }}>Made with Care</h3>
                <p style={{ color: 'var(--text-secondary)' }}>
                  Built by people with ADHD, for people with ADHD
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Community Section */}
        <section style={{ 
          padding: 'var(--space-16) 0',
          background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)'
        }} id="community-section">
          <div className="container" style={{ textAlign: 'center' }}>
            <div className="section-title-wrap" style={{ marginBottom: 'var(--space-6)' }}>
              <h2 style={{ color: 'var(--text-on-primary)' }}>Join the Community</h2>
            </div>
            <p style={{ 
              fontSize: 'var(--text-xl)', 
              color: 'var(--text-on-primary)', 
              marginBottom: 'var(--space-8)',
              maxWidth: '700px',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}>
              Connect with others who understand your ADHD journey. Share experiences, get support, and thrive together.
            </p>
            <Link to="/community" className="action-btn secondary" onClick={() => playSound('click')}>
              <i className='bx bx-group'></i>
              <span>Explore Community</span>
            </Link>
          </div>
        </section>

        {/* Contact Section */}
        <section style={{ 
          padding: 'var(--space-16) 0',
          backgroundColor: 'var(--bg-surface)' 
        }} id="contact-section">
          <div className="container" style={{ textAlign: 'center' }}>
            <div className="section-title-wrap" style={{ marginBottom: 'var(--space-6)' }}>
              <div style={{ fontSize: '48px', marginBottom: 'var(--space-2)' }}>📬</div>
              <h2>Get in Touch</h2>
            </div>
            <p style={{ 
              fontSize: 'var(--text-lg)', 
              color: 'var(--text-secondary)', 
              marginBottom: 'var(--space-8)',
              maxWidth: '600px',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}>
              Have feedback or questions? We'd love to hear from you!
            </p>
            <Link to="/contact" className="action-btn primary" onClick={() => playSound('click')}>
              <i className='bx bx-envelope'></i>
              <span>Contact Us</span>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer is provided by Layout when routes use RouteWithLayout */}
    </>
  );
}

Home.seo = {
  title: 'The ADHD Indian — Find ADHD-friendly Therapists',
  description: 'Search verified ADHD-friendly psychologists, psychiatrists and counselors in India. Read reviews, filter by specialty, and book consultations.',
  canonical: '/',
  openGraph: {
    title: 'The ADHD Indian — ADHD Friendly Psychs',
    description: 'Find ADHD-friendly psychologists and therapists near you. Search verified practitioners and get tailored support.',
    url: '/',
    image: '/logo/adhd-logo-static.png'
  }
};
