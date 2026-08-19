import React, { useState } from "react";
import "./styles/Footer.css";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const footerLinks = {
    company: [
      { label: "About Us", link: "#about" },
      { label: "Careers", link: "#careers" },
      { label: "Blog", link: "#blog" },
      { label: "Press", link: "#press" },
      { label: "Partners", link: "#partners" },
    ],
    services: [
      { label: "Flights", link: "#flights" },
      { label: "Hotels", link: "#hotels" },
      { label: "Car Rentals", link: "#cars" },
      { label: "Vacation Packages", link: "#packages" },
      { label: "Cruises", link: "#cruises" },
    ],
    support: [
      { label: "Help Center", link: "#help" },
      { label: "Contact Us", link: "#contact" },
      { label: "FAQs", link: "#faqs" },
      { label: "Privacy Policy", link: "#privacy" },
      { label: "Terms of Service", link: "#terms" },
    ],
  };

  const socialLinks = [
    { name: "Facebook", icon: "📘", color: "#1877f2" },
    { name: "Twitter", icon: "🐦", color: "#1da1f2" },
    { name: "Instagram", icon: "📸", color: "#e4405f" },
    { name: "YouTube", icon: "▶️", color: "#ff0000" },
    { name: "LinkedIn", icon: "🔗", color: "#0a66c2" },
  ];

  const paymentMethods = [
    "💳 Visa",
    "💳 Mastercard",
    "💳 American Express",
    "💳 PayPal",
    "💳 Apple Pay",
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-main">
          {/* Brand Section */}
          <div className="footer-brand">
            <div className="brand-logo">
              <span className="logo-icon">✈</span>
              <div className="logo-text">
                <span className="logo-main">FlyEasy</span>
                <span className="logo-tagline">Travel Beyond Limits</span>
              </div>
            </div>
            <p className="brand-description">
              Discover the world with FlyEasy. We provide the best travel deals,
              exclusive destinations, and unforgettable experiences. Your journey
              starts here.
            </p>
            <div className="brand-social">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className="social-link"
                  aria-label={social.name}
                  style={{ "--social-color": social.color }}
                >
                  <span className="social-icon">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          <div className="footer-links">
            <div className="links-column">
              <h4 className="links-title">Company</h4>
              <ul className="links-list">
                {footerLinks.company.map((item) => (
                  <li key={item.label}>
                    <a href={item.link}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="links-column">
              <h4 className="links-title">Services</h4>
              <ul className="links-list">
                {footerLinks.services.map((item) => (
                  <li key={item.label}>
                    <a href={item.link}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="links-column">
              <h4 className="links-title">Support</h4>
              <ul className="links-list">
                {footerLinks.support.map((item) => (
                  <li key={item.label}>
                    <a href={item.link}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="footer-newsletter">
            <h4 className="newsletter-title">
              📬 Subscribe to Our Newsletter
            </h4>
            <p className="newsletter-description">
              Get the best travel deals, tips, and exclusive offers delivered
              straight to your inbox.
            </p>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="newsletter-input"
              />
              <button type="submit" className="newsletter-btn">
                <span>Subscribe</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M4 10H16M12 6L16 10L12 14"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </form>
            {isSubscribed && (
              <div className="subscribe-success">
                <span>✅</span> Subscribed successfully!
              </div>
            )}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <p className="copyright">
              © {currentYear} <strong>FlyEasy</strong>. All rights reserved.
            </p>
            <div className="footer-bottom-links">
              <a href="#privacy">Privacy</a>
              <span className="divider">|</span>
              <a href="#terms">Terms</a>
              <span className="divider">|</span>
              <a href="#cookies">Cookies</a>
            </div>
          </div>
          <div className="footer-bottom-right">
            <div className="payment-methods">
              {paymentMethods.map((method) => (
                <span key={method} className="payment-badge">
                  {method}
                </span>
              ))}
            </div>
            <span className="footer-badge">🌍 Global Travel</span>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        className="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 19V5M5 12L12 5L19 12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </footer>
  );
};

export default Footer;