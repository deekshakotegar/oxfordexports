import React from "react";
import "../styles/Partners.css";
import logopetroge from '../assets/logo-pet.png';
import logoupi from '../assets/logo-upi.png'

const partnersData = [
  {
    name: "Petroge Energy",
    location: "Tbilisi, Georgia",
    logo: logopetroge,
  },
  {
    name: "UPI GROUP",
    location: "Singapore",
    logo: logoupi,
  },
];

export default function AboutPartners() {
  return (
    <section className="partners-section">
      <div className="container">
        <h2 className="section-title">Our Partners</h2>

        <div className="partners-list">
  {partnersData.map((partner, idx) => (
    <div
      key={idx}
      className={`partner-card ${idx === 0 ? "petroge" : ""}`} 
    >
      <div className="partner-logo">
        <img src={partner.logo} alt={partner.name} />
      </div>
      
    </div>
  ))}
</div>


        {/* <h2 className="section-title">Contact</h2>

        <div className="contact-card">
          <p><strong>Name:</strong> N Subramanian</p>
          <p><strong>Address:</strong> Suite 4 A, The Monarch, PT Usha Road, India 682011</p>
          <p>
            <strong>Email:</strong>{" "}
            <a href="mailto:subu@oxfordexports.in">subu@oxfordexports.in</a>
          </p>
          <p>
            <strong>Contact No:</strong>{" "}
            <a href="https://wa.me/919895211011" target="_blank" rel="noopener noreferrer">
              +91 98952 11011 (WhatsApp)
            </a>
          </p>
        </div> */}
      </div>
    </section>
  );
}
