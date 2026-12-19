import React from 'react';
const paths = [
  { title: 'Find your focus.', category: 'ACOUSTIC WORKSPACES', image: 'concept-focus-pod.webp', alt: 'Individual acoustic pod in a bright office', href: '#zpods', cta: 'Discover ZPods' },
  { title: 'Build your next space.', category: 'BESPOKE & MODULAR', image: 'concept-site-office.webp', alt: 'Glazed modular office and meeting space', href: '#products', cta: 'Explore modular solutions' },
  { title: 'Care for your people.', category: 'SANITATION & WELFARE', image: 'concept-welfare.webp', alt: 'Concept for a modular sanitation and ablution block', href: '#products', cta: 'Explore welfare facilities' },
];
export default function SolutionPaths() {
  return <section className="solution-paths section-space"><div className="page-container"><div className="path-intro"><p className="section-eyebrow">A DIFFERENT WAY TO THINK ABOUT SPACE</p><h2>For the way you work.<br /><em>And the way you live.</em></h2><p>From a quiet corner to an entire site. Thoughtfully designed spaces, made for whatever comes next.</p></div><div className="path-grid">{paths.map(path => <a key={path.title} href={path.href} className="path-card"><img src={`/assets/${path.image}`} alt={path.alt} loading="lazy" /><div><p className="section-eyebrow">{path.category}</p><h3>{path.title}</h3><span>{path.cta}</span></div></a>)}</div></div></section>;
}
