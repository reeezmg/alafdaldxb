import React, { useState } from 'react';

const PRODUCT_DATA = [
  {
    key: "portable-toilets", category: "Sanitation & welfare",
    title: "Portable Toilets",
    desc: "Portable sanitary facilities for sites and events, with fittings and service connections scoped to your location.",
    imageUrl: "/assets/concept-welfare.webp",
  },
  {
    key: "shower-cabins", category: "Sanitation & welfare",
    title: "Shower Cabins",
    desc: "Robust shower cabin systems — single or multi-stall — with quick plumbing hookup.",
    imageUrl: "/assets/concept-welfare.webp",
  },
  {
    key: "construction-site-cabins", category: "Modular spaces",
    title: "Construction Site Cabins",
    desc: "Rugged site cabins for supervisors, stores and welfare — built for heavy use.",
    imageUrl: "/assets/concept-site-office.webp",
  },
  {
    key: "custom-fabricated", category: "Modular spaces",
    title: "Custom Fabricated Cabins",
    desc: "Tailor-made prefab cabins and modular solutions built to your requirements.",
    imageUrl: "/assets/hero-architectural-scene.webp",
  },
  {
    key: "maintenance-units", category: "Modular spaces",
    title: "Maintenance Units",
    desc: "Dedicated space for tools, storage and service teams, configured around everyday site operations.",
    imageUrl: "/assets/concept-site-office.webp",
  },
  {
    key: "executive-porta-cabins", category: "Modular spaces",
    title: "Executive Porta Cabins",
    desc: "Considered offices and client-facing facilities, with coordinated glazing, finishes and service provisions.",
    imageUrl: "/assets/hero-architectural-scene.webp",
  },
];

const categories = ['All solutions', 'Modular spaces', 'Sanitation & welfare'];

export default function Products() {
  const [category, setCategory] = useState('All solutions');
  const products = PRODUCT_DATA.filter(product => category === 'All solutions' || product.category === category);
  return <section id="products" className="section-space products-section"><div className="page-container">
    <div className="section-heading"><div><p className="section-eyebrow">A SPACE FOR EVERY REQUIREMENT</p><h2>Your space. Your specification.</h2></div><p>From focused workspaces to essential site facilities. Choose a starting point. We shape the layout, specification and finish around your project.</p></div>
    <div className="product-filter" role="group" aria-label="Filter products">{categories.map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}<a href="#zpods" className="zpods-filter">Discover ZPods</a></div>
    <div className="product-grid" aria-live="polite">{products.map(product => <article className="product-card" key={product.key}><div className="product-image"><img src={product.imageUrl} alt={product.title} loading="lazy" /></div><div className="product-copy"><p className="product-category">{product.category}</p><h3>{product.title}</h3><p>{product.desc}</p><a href="#contact" className="text-link">Enquire about this space</a></div></article>)}</div>
    <p className="fine-print collection-note">Design concepts shown. Unit dimensions, fittings, finishes and service provisions are confirmed in your quotation.</p>
  </div></section>;
}
