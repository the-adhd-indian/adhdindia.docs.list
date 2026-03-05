import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section footer-left">
            <h3>ADHD Friendly Psychs</h3>
            <div className="footer-meta" style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)' }}>
              <div>Made with <span style={{ color: 'var(--primary)' }}>💜</span> and hyperfocus by <a href="https://github.com/impulse" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)' }}>Impulse</a></div>
              <div style={{ marginTop: 'var(--space-2)' }}>Version 4.0 — &copy; 2026 The ADHD Indian. All rights reserved.</div>
            </div>
          </div>
          
          <div className="footer-section footer-quicklinks">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Homepage</Link></li>
              <li><Link to="/find-expert">ADHD Friendly Psychs</Link></li>
              <li><Link to="/add-psych">Add your Psych</Link></li>
              <li><Link to="/blog">Blog Section</Link></li>
              <li><Link to="/adhd-fun">ADHD Fun</Link></li>
              <li><Link to="/whats-new">What's New</Link></li>
              <li><Link to="/community">Community</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/privacy">Privacy Policy & T&C</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
