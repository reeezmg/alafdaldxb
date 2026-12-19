import React from 'react';
import { PencilRuler, Factory, Truck, Wrench } from 'lucide-react';
const steps = [
  { icon: PencilRuler, title: 'Shape the brief', text: 'Define the use, layout, finishes and services around your project.' },
  { icon: Factory, title: 'Make it yours', text: 'Manufacture and fit out against the agreed scope and specification.' },
  { icon: Truck, title: 'Bring it to site', text: 'Coordinate transport, site access and the right delivery window.' },
  { icon: Wrench, title: 'Ready for handover', text: 'Position, connect and complete the agreed installation scope.' },
];
export default function Process() {
  return <section className="section-space process-section"><div className="page-container"><div className="section-heading"><div><p className="section-eyebrow">FROM BRIEF TO HANDOVER</p><h2>One partner.<br />A connected journey.</h2></div><p>Design, manufacture, delivery and installation brought together under one agreed scope. Available for sale or rental to suit your project.</p></div><div className="process-grid">{steps.map(({icon: Icon, title, text}) => <div key={title}><Icon size={30} strokeWidth={1.3} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></div>)}</div></div></section>;
}
