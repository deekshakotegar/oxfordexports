import React from "react";
import { motion } from "framer-motion";
import "../styles/Product.css";

const productsData = [
  {
    category: "Petroleum Products",
    products: [
      {
        title: "EN590 10PPM Diesel",
        description:
          "We supply EN590 to buyers who are ready to move. EU-spec diesel, exportable FOB, CIF, or Vopak-to-Vopak from Rotterdam, Houston, Fujairah, and Central Asia. Our allocations are active. offers. No We engage with end buyers and authorized mandates only.",
      },
      {
        title: "Jet A1 Aviation Fuel",
        description:
          "We supply certified Jet A1 for airlines, military buyers, and charter operators. Product available FOB and CIF from secure tanks. We prioritize readiness and only engage when there’s a Tank Storage Agreement (TSA) or Tank Storage Receipt (TSR) in place or CPA with Q88",
      },
      {
        title: "D6 Virgin Fuel Oil",
        description:
          "We supply D6 FOB and CIF with real allocation and lift-ready volumes. Product in demand across We verify storage, refinery link, and readiness before engagement.",
      },
    ],
  },
  {
    category: "Crude Oil",
    products: [
      {
        title: "Bitumen 60/70 & 80/100",
        description:
          "We supply Bitumen 60/70 and 80/100 for roadworks, infrastructure, and state-level projects. Product is available FOB or CIF from verified terminals. We welcome inquiries from contractors and procurement officers—as long as the request is real.",
      },
    ],
  },
  {
    category: "LPG AND LNG",
    products: [
      {
        title: "LPG & LNG",
        description:
          "We supply LPG and LNG under structured, verifiable terms. Product available from tank to vessel, with compliance and performance built in. If the buyer is prepared, we move. If not, we don’t.",
      },
    ],
  },
  {
    category: "Fertilizers",
    products: [
      { title: "UREA", description: "Direct access to refineries and resellers. Supply on CIF basis, time bound." },
      { title: "SULPHUR", description: "CIF supply from verified sources. Time-bound and reliable." },
      { title: "NPK 16-16-16", description: "High-quality NPK fertilizer for agricultural applications. CIF supply from verified suppliers." },
      { title: "DAP", description: "Diammonium phosphate supply for agriculture. CIF supply, verified sources only." },
    ],
  },
];

export default function ProductsPage() {
  return (
    <>
<section className="product-page-banner">
        <div className="banner-overlay">
          <h1>Products we offer</h1>
        </div>
      </section>
    <section className="products-page">
        
      <div className="container">
        
        {/* <h1 className="page-title">Our Products</h1> */}

        {productsData.map((section, idx) => (
          <div key={idx} className="product-section">
            <h2 className="section-title">{section.category}</h2>
            <div className="product-list">
              {section.products.map((product, index) => (
                <motion.div
                  key={index}
                  className="product-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
    </>
  );
}
