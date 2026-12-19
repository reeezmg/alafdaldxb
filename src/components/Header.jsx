import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import BrandLogo from './BrandLogo';
const links = [{ label: 'Solutions', href: '#products' },{ label: 'ZPods', href: '#zpods' },{ label: 'Design studio', href: '#studio' },{ label: 'Our approach', href: '#about' }];
export default function Header() {
  const [open,setOpen]=useState(false);
  const [mega,setMega]=useState(false);
  const ref=useRef(null);const button=useRef(null);
  useEffect(()=>{
    const key=e=>{if(e.key==='Escape'){setOpen(false);setMega(false);button.current?.focus();}};
    const outside=e=>{if(!ref.current?.contains(e.target)){setOpen(false);setMega(false);}};
    const media=window.matchMedia('(min-width: 1024px)');const resize=()=>{setOpen(false);setMega(false);};
    document.addEventListener('keydown',key);document.addEventListener('pointerdown',outside);media.addEventListener('change',resize);
    return()=>{document.removeEventListener('keydown',key);document.removeEventListener('pointerdown',outside);media.removeEventListener('change',resize);};
  },[]);
  const close=()=>{setOpen(false);setMega(false);};
  return <header ref={ref} className="site-header new-header"><div className="utility-bar"><span>Dubai, UAE</span><span>Bespoke spaces. Sale &amp; rental.</span><a href="mailto:sales@alafdaldxb.com">sales@alafdaldxb.com</a></div><div className="page-container main-header"><a href="#home" aria-label="Al Afdal home" onClick={close}><BrandLogo /></a><nav aria-label="Main navigation" className="desktop-nav"><div className="solutions-nav"><a href="#products" className="nav-link" onClick={close}>Solutions</a><button type="button" aria-label="Browse solutions" aria-expanded={mega} aria-controls="solutions-menu" onClick={()=>setMega(value=>!value)}><ChevronDown size={16} /></button></div>{links.slice(1).map(link=><a key={link.href} href={link.href} className="nav-link" onClick={close}>{link.label}</a>)}<a href="#contact" className="quote-link" onClick={close}>Plan your project</a></nav><button ref={button} type="button" onClick={()=>{setOpen(value=>!value);setMega(false);}} aria-expanded={open} aria-controls="mobile-menu" aria-label={open?'Close menu':'Open menu'} className="mobile-menu-toggle">{open?<X size={24}/>:<Menu size={24}/>}</button></div>{mega&&<nav id="solutions-menu" aria-label="Solutions menu" className="mega-menu"><div className="page-container mega-grid">{[{title:'Acoustic workspaces',text:'Private calls. Clearer thinking.',image:'concept-focus-pod.webp',href:'#zpods'},{title:'Bespoke modular spaces',text:'Work, living and site operations.',image:'concept-site-office.webp',href:'#products'},{title:'Sanitation & ablution',text:'Essential facilities, considered.',image:'concept-welfare.webp',href:'#products'}].map(item=><a href={item.href} onClick={close} key={item.title}><img src={`/assets/${item.image}`} alt=""/><strong>{item.title}</strong><span>{item.text}</span></a>)}</div></nav>}{open&&<nav id="mobile-menu" aria-label="Mobile navigation" className="mobile-navigation">{links.map(link=><a key={link.href} href={link.href} onClick={close} className="mobile-nav-link">{link.label}</a>)}<a href="#gallery" onClick={close} className="mobile-nav-link">Spaces &amp; interiors</a><a href="#contact" onClick={close} className="quote-link">Plan your project</a></nav>}</header>;
}
