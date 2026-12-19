import React, { useState } from 'react';
const uses = [
  { label: 'Meet & collaborate', title: 'Room for the conversation.', text: 'Bring a dedicated meeting space into the workplace you already have. For team discussions, interviews, video meetings and focused collaboration.', image: '/assets/hero-architectural-scene.webp', alt: 'Acoustic meeting pod with seating for workplace conversations', features: ['Team discussions', 'Video meetings', 'Custom seating & finishes'] },
  { label: 'Call & focus', title: 'Your own quiet corner.', text: 'Step away from the open office without stepping out of the workplace. A dedicated acoustic space for private calls and work that needs your full attention.', image: '/assets/concept-focus-pod.webp', alt: 'Individual acoustic pod in a bright glazed office', features: ['Private calls', 'Focused work', 'A layout that works for you'] },
];
export default function ZPods() {
  const [selected, setSelected] = useState(0);
  const use = uses[selected];
  return <section id="zpods" className="zpods-section section-space"><div className="page-container">
    <div className="zpods-heading"><div className="zpods-brand"><img src="/assets/zpods-wordmark.png" alt="ZPods" width="587" height="101" /><span>BY AL AFDAL</span></div><p>Less distraction.<br />More possibility.</p></div>
    <div className="zpods-layout"><div className={`zpods-image ${selected === 0 ? 'zpods-meeting-image' : ''}`}><img src={use.image} alt={use.alt} loading="lazy" /><span>ACOUSTIC SPACES / MADE FOR YOUR WORKING DAY</span></div><div className="zpods-copy">
      <p className="section-eyebrow">A LITTLE SPACE. A BIG DIFFERENCE.</p><h2>Space to focus.<br /><em>Room to connect.</em></h2>
      <div className="zpods-switch" role="group" aria-label="Explore ZPods uses">{uses.map((item, index) => <button key={item.label} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.label}</button>)}</div>
      <div className="zpods-details" aria-live="polite"><h3>{use.title}</h3><p>{use.text}</p><ul>{use.features.map(feature => <li key={feature}>{feature}</li>)}</ul></div>
      <a href="#contact" className="button button-red">Find your ZPod</a><p className="fine-print">Lighting, power, furniture, ventilation and acoustic treatments are coordinated to your brief. Performance and included features depend on the selected specification.</p>
    </div></div>
  </div></section>;
}
