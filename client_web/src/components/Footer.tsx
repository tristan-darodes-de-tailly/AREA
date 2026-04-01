import React from 'react';
import '../stylesheet/components/Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h5>Resources</h5>
          <ul>
            <li><a href="/help">Help</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/developers">Developers</a></li>
            <li><a href="/status">Status</a></li>
            <li><a href="/client.apk">Download APK</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h5>Company</h5>
          <ul>
            <li><a href="/about">About</a></li>
            <li><a href="/jobs">Jobs</a></li>
            <li><a href="/press">Press</a></li>
            <li><a href="/privacy">Privacy</a></li>
          </ul>
        </div>
        <div className="footer-section social-media">
          <h5>Connect with us</h5>
          <ul>
            <li><a href="https://twitter.com">Twitter</a></li>
            <li><a href="https://facebook.com">Facebook</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 Area Corp. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
