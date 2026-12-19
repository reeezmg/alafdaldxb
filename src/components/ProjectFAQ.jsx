import React from 'react';
const questions = [
  ['Can I buy or rent a unit?', 'Both sale and rental can be discussed. The right option depends on how long you need the space, the specification and availability. We confirm commercial terms as part of your proposal.'],
  ['What can I customise?', 'Discuss layout, exterior finish, glazing, partitions, furniture and services around the intended use. For ZPods, we can also discuss acoustic treatment, lighting, ventilation and power as part of the selected specification.'],
  ['What do you need to prepare a quote?', 'Share the intended use, quantity, preferred dimensions, site location, required date, finish level and whether you prefer sale or rental. Photos or a site plan are useful starting points.'],
  ['How do delivery and installation work?', 'Transport, access, positioning, utility connections and the handover scope are coordinated with your site team. Foundations, approvals and the responsibilities of each party are confirmed for the specific project.'],
  ['Are the visuals exact product specifications?', 'The images and 3D studio illustrate design possibilities. Final dimensions, engineering, materials, fittings and acoustic performance are confirmed in the agreed project specification.'],
];
export default function ProjectFAQ(){return <section className="faq-section section-space"><div className="page-container faq-layout"><div><p className="section-eyebrow">LET'S MAKE IT CLEAR</p><h2>A few things<br /><em>you might be asking.</em></h2><a href="#contact" className="text-link">Ask us something else</a></div><div>{questions.map(([question,answer])=><details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></div></section>;}
