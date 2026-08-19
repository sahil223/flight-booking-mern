import React, { useState, useEffect, useRef } from "react";
import "./styles/Content.css";

const Content = () => {
  const [activeTab, setActiveTab] = useState("popular");
  const [isVisible, setIsVisible] = useState({});
  const sectionRefs = useRef({});

  const destinations = [
    {
      id: 1,
      name: "Paris, France",
      price: "",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      reviews: 1243,
      duration: "7 Days",
      tag: "Popular",
      type: "popular",
    },
    {
      id: 2,
      name: "Bali, Indonesia",
      price: "",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      reviews: 982,
      duration: "5 Days",
      tag: "Trending",
      type: "popular",
    },
    {
      id: 3,
      name: "Tokyo, Japan",
      price: "",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80",
      rating: 4.7,
      reviews: 1567,
      duration: "10 Days",
      tag: "Luxury",
      type: "popular",
    },
    {
      id: 4,
      name: "Santorini, Greece",
      price: "",
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      reviews: 876,
      duration: "6 Days",
      tag: "Romantic",
      type: "popular",
    },
    {
      id: 5,
      name: "Dubai, UAE",
      price: "",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
      rating: 4.6,
      reviews: 2134,
      duration: "8 Days",
      tag: "Premium",
      type: "luxury",
    },
    {
      id: 6,
      name: "Switzerland",
      price: "",
      image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      reviews: 1456,
      duration: "12 Days",
      tag: "Adventure",
      type: "luxury",
    },
  ];

  const categories = [
    { id: "popular", label: "🔥 Popular", icon: "⭐" },
    { id: "luxury", label: "💎 Luxury", icon: "👑" },
    { id: "adventure", label: "🏔️ Adventure", icon: "⛰️" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({
              ...prev,
              [entry.target.id]: true,
            }));
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const filteredDestinations = destinations.filter(
    (dest) => dest.type === activeTab || activeTab === "popular"
  );

  return (
    <div className="content-wrapper">
      {/* Hero Section */}
      <section className="content-hero" id="hero" ref={(el) => (sectionRefs.current.hero = el)}>
        <div className="hero-bg-pattern"></div>
        <div className="hero-content">
          <span className="hero-badge">✨ Discover Your Next Adventure</span>
          <h1 className="hero-title">
            Explore the <span className="hero-highlight">World</span>'s Best
            <br />
            Destinations
          </h1>
          <p className="hero-description">
            Handpicked destinations, exclusive deals, and unforgettable experiences
            waiting for you. Start your journey today.
          </p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">Destinations</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">4.8⭐</span>
              <span className="stat-label">Average Rating</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">1M+</span>
              <span className="stat-label">Happy Travelers</span>
            </div>
          </div>
        </div>
        <div className="hero-floating-cards">
          <div className="floating-card card-1">
            <span>✈️</span>
            <span>50% Off</span>
          </div>
          <div className="floating-card card-2">
            <span>🏨</span>
            <span>Free Stay</span>
          </div>
          <div className="floating-card card-3">
            <span>🎁</span>
            <span>Bonus</span>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section" id="categories">
        <div className="section-header">
          <span className="section-label">🏷️ Categories</span>
          <h2 className="section-title">Browse by <span>Interest</span></h2>
        </div>
        <div className="categories-grid">
          {categories.map((category) => (
            <button
              key={category.id}
              className={`category-card ${activeTab === category.id ? "active" : ""}`}
              onClick={() => setActiveTab(category.id)}
            >
              <span className="category-icon">{category.icon}</span>
              <span className="category-label">{category.label}</span>
              <div className="category-ripple"></div>
            </button>
          ))}
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="destinations-section" id="destinations">
        <div className="section-header">
          <span className="section-label">📍 Featured Destinations</span>
          <h2 className="section-title">Popular <span>Getaways</span></h2>
        </div>
        <div className="destinations-grid">
          {(activeTab === "popular" ? destinations : filteredDestinations).map(
            (dest, index) => (
              <div
                key={dest.id}
                className={`destination-card ${isVisible[`dest-${dest.id}`] ? "visible" : ""}`}
                id={`dest-${dest.id}`}
                ref={(el) => (sectionRefs.current[`dest-${dest.id}`] = el)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="card-image-wrapper">
                  <img src={dest.image} alt={dest.name} className="card-image" />
                  <span className="card-tag">{dest.tag}</span>
                  <div className="card-overlay">
                    <button className="card-quick-view">Quick View</button>
                  </div>
                </div>
                <div className="card-body">
                  <div className="card-header">
                    <h3 className="card-title">{dest.name}</h3>
                    <span className="card-price">{dest.price}</span>
                  </div>
                  <div className="card-details">
                    <span className="card-duration">⏱️ {dest.duration}</span>
                    <span className="card-rating">
                      ⭐ {dest.rating} ({dest.reviews})
                    </span>
                  </div>
                  <button className="card-book-btn">
                    <span>Book Now</span>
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
                </div>
              </div>
            )
          )}
        </div>
        <div className="view-all-wrapper">
          <button className="view-all-btn">
            <span>View All Destinations</span>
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
        </div>
      </section>

      {/* Featured CTA Section */}
      <section className="cta-section" id="cta">
        <div className="cta-container">
          <div className="cta-content">
            <span className="cta-badge">🎯 Limited Time Offer</span>
            <h2 className="cta-title">
              Get <span>20% Off</span> on Your First Booking
            </h2>
            <p className="cta-description">
              Join thousands of happy travelers. Book your dream vacation today
              and save big with our exclusive deals.
            </p>
            <div className="cta-buttons">
              <button className="cta-primary">
                <span>Get Started</span>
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
              <button className="cta-secondary">Learn More</button>
            </div>
          </div>
          <div className="cta-image">
            <img
              src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80"
              alt="Travel promotion"
            />
            <div className="cta-offer-badge">-20%</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Content;
