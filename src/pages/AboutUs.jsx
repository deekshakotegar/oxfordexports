import React from "react";
import "../styles/AboutUs.css";
import bannerImage from "../assets/hero_2.png"; // Replace with your banner image
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import AboutPartners from './Patners';

export default function AboutUs() {
    const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.replace("#", ""));
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);
    return (
      <div className="about-us-page">
        {/* Banner */}
        <section
          className="about-banner"
          style={{ backgroundImage: `url(${bannerImage})` }}
        >
          
            <h1 className="fade-in">About Oxford Exports</h1>
         
        </section>
  
        {/* Content Section */}
        <section className="about-content">
          <div className="container">
            <p>
              We specialize in facilitating high-value Petroleum and
              Petrochemical transactions by representing a network of qualified
              and reputable buyers and Sellers across the Middle East, Europe,
              East Africa, and East Asia.
            </p>
  
            <p>
              As a trusted first point of engagement, Oxford Exports conducts
              comprehensive initial due diligence on all potential buyers and
              Sellers to ensure credibility, financial capability, and readiness
              to transact. This approach allows us to streamline the procurement
              process and foster efficient, secure, and result-oriented
              partnerships between vetted buyers and reliable suppliers.
            </p>
  
            <p>
              In view of our expanding portfolio, growing demand & our current
              efforts to expand our strategic partnerships, we are keen to
              explore a potential trading affiliation and explore potential
              avenues of cooperation with your esteemed company.
            </p>
  
            {/* Vision Section */}
            <div className="single-column-section" id="vision">
              <h2>Our Vision</h2>
              <p>
                Seamless Energy solutions, Empowering Energy Trade, Trusted Global
                connections
              </p>
              <p>
                At Oxford Exports, we envision a world where energy trade is
                seamless, efficient, and sustainable. We strive to be the trusted
                partner for businesses navigating the complex global petroleum
                market, connecting buyers and sellers, and facilitating
                transactions with integrity and expertise.
              </p>
              <ul>
                <li>Foster a culture of innovation, transparency, and reliability</li>
                <li>Build lasting relationships with clients, partners, and stakeholders</li>
                <li>Drive growth and prosperity in the energy sector</li>
                <li>Contribute to a more sustainable energy future</li>
              </ul>
            </div>
  
            {/* Mission Section */}
            <div className="single-column-section" id="mission">
              <h2>Our Mission</h2>
              <p>
                "To facilitate seamless petroleum transactions, foster strong
                relationships, and drive growth for our clients and partners,
                while promoting a sustainable energy future."
              </p>
              <p>We achieve this by:</p>
              <ul>
                <li>Empowering energy trade through expertise, innovation, and partnerships.</li>
                <li>Connecting markets, delivering value, and driving growth.</li>
                <li>Your trusted partner in petroleum trade, committed to excellence and sustainability.</li>
                <li>Building trust through transparency, reliability, and integrity</li>
                <li>Delivering exceptional service and value to our clients and partners</li>
              </ul>
            </div>
            <section>
            <AboutPartners />
            </section>
          </div>
        </section>
      </div>
    );
  }