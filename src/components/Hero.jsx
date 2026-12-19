import React from 'react';
import WhatsAppIcon from './WhatsAppIcon';
export default function Hero() {
  return <section id="home" className="hero-section">
    <div className="immersive-hero">
      <img src="/assets/hero-architectural-scene.webp" alt="Architectural concept of an Al Afdal modular meeting cabin in a sunlit Dubai workplace" width="1672" height="941" fetchpriority="high" className="immersive-background" />
      <div className="immersive-shade" />
      <div className="page-container immersive-content">
        <p className="section-eyebrow">AL AFDAL / SPACES WITHOUT LIMITS</p>
        <h1>Great things<br />happen <em>inside.</em></h1>
        <p className="immersive-subtitle">Bespoke modular spaces.<br />Sanitation, Ablution &amp; Site Solutions.</p>
        <p className="immersive-intro">Offices, interiors, accommodation and acoustic <a href="#zpods">ZPods</a>. Designed around your people. Built around your project.</p>
        <div className="button-row"><a href="#products" className="button button-red">Explore our spaces</a><a href="#contact" className="button button-outline-light">Start a conversation</a></div>
      </div>
      <div className="page-container immersive-bottom"><p>DESIGN. MANUFACTURE. DELIVER. INSTALL.</p><span>Architectural concept visual</span><a href="#zpods" aria-label="Discover ZPods"><img src="/assets/zpods-wordmark.png" alt="ZPods" width="587" height="101" /></a></div>
    </div>
    <div className="hero-service-bar page-container"><p>Porta cabins. Portable units. Prefab modular units.<br /><strong>Porta cabin site offices &amp; labour accommodation.</strong></p><a href="https://wa.me/971586919282" target="_blank" rel="noopener noreferrer"><WhatsAppIcon />Let's talk on WhatsApp</a></div>
  </section>;
}
