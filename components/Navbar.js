'use client';
import {useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {Menu,X,ArrowUpRight} from 'lucide-react';

const links=[['Home','/'],['About','/about'],['Collections','/collections'],['Manufacturing','/manufacturing'],['Our Expertise','/expertise'],['Contact','/contact']];
const whatsappUrl='https://wa.me/919718075073?text='+encodeURIComponent('नमस्ते MANNATTEES, मुझे bulk clothing order के बारे में बात करनी है। कृपया आगे की जानकारी साझा करें। / Hello MANNATTEES, I’d like to discuss a bulk clothing order. Please share the next steps.');

export default function Navbar(){
  const [open,setOpen]=useState(false);
  return <header className="nav">
    <div className="nav-inner">
      <Link href="/" className="brand" aria-label="MANNATTEES home">
        <Image src="/mannattees-monogram.svg" alt="" width={54} height={36} priority/>
        <span>MANNATTEES</span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(([label,url])=><Link key={url} href={url}>{label}</Link>)}</nav>
      <a className="nav-cta" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat with MANNATTEES on WhatsApp at +91 97180 75073">LET’S TALK ON WHATSAPP <ArrowUpRight size={14}/></a>
      <button className="menu-btn" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div>
    {open&&<nav className="mobile-nav" aria-label="Mobile navigation">{links.map(([label,url])=><Link key={url} onClick={()=>setOpen(false)} href={url}>{label}<ArrowUpRight size={16}/></Link>)}<a onClick={()=>setOpen(false)} href={whatsappUrl} target="_blank" rel="noreferrer" className="mobile-cta">CHAT WITH US ON WHATSAPP <ArrowUpRight size={14}/></a></nav>}
    <style jsx>{`
      .nav{height:82px;position:sticky;top:0;z-index:40;background:rgba(245,242,235,.94);backdrop-filter:blur(14px);border-bottom:1px solid rgba(21,43,53,.12)}
      .nav-inner{height:100%;width:min(1320px,calc(100% - 64px));margin:auto;display:flex;align-items:center;justify-content:space-between}
      .brand{font:800 21px/1 Manrope,sans-serif;letter-spacing:-.07em;display:flex;align-items:center;gap:8px;color:#152b35;white-space:nowrap}
      .brand :global(img){width:47px;height:34px;object-fit:contain}
      .desktop-nav{display:flex;gap:28px;align-items:center}
      .desktop-nav a{font-size:11px;color:#526066;transition:color .2s}
      .desktop-nav a:hover{color:#ad7957}
      .nav-cta{background:#152b35;color:#f5f2eb;padding:14px 17px;font-size:9px;font-weight:700;letter-spacing:.14em;display:flex;align-items:center;gap:10px;white-space:nowrap;transition:background .2s}
      .nav-cta:hover{background:#ad7957}
      .menu-btn{display:none;border:0;background:none;color:#152b35;cursor:pointer}
      .mobile-nav{display:none}
      @media(max-width:900px){
        .desktop-nav{display:none}.menu-btn{display:block}.nav-cta{margin-left:auto;margin-right:20px}
        .nav-inner{width:calc(100% - 40px)}
        .mobile-nav{position:absolute;display:flex;flex-direction:column;gap:0;top:82px;left:0;right:0;background:#152b35;color:#f5f2eb;padding:14px 24px 24px}
        .mobile-nav a{padding:17px 0;border-bottom:1px solid rgba(255,255,255,.15);display:flex;justify-content:space-between}
        .mobile-cta{font-size:10px;letter-spacing:.12em;font-weight:700}
      }
      @media(max-width:480px){.nav{height:72px}.nav-inner{width:calc(100% - 32px)}.brand{font-size:18px;gap:5px}.brand :global(img){width:39px;height:29px}.nav-cta{font-size:8px;padding:12px;margin-right:12px}.mobile-nav{top:72px}}
    `}</style>
  </header>;
}
