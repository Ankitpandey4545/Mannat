'use client';
import {useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {Menu,X,ArrowUpRight,Phone,MapPin,MessageCircle} from 'lucide-react';

const links=[['About','/about'],['Contact','/contact']];
const whatsappUrl='https://wa.me/919718075073?text='+encodeURIComponent('नमस्ते MANNATTEES, मुझे bulk clothing order के बारे में बात करनी है। कृपया आगे की जानकारी साझा करें। / Hello MANNATTEES, I’d like to discuss a bulk clothing order. Please share the next steps.');

export default function Navbar(){
  const [open,setOpen]=useState(false);
  return <header className="nav">
    <div className="nav-contact-strip"><a className="nav-call" href="tel:+919718075073"><Phone size={14}/> CALL ME</a><a className="nav-phone" href="tel:+919718075073">+91 97180 75073</a><span className="nav-contact-divider" aria-hidden="true"/><a className="nav-location" href="https://maps.google.com/?q=DSIDC+Shed+178%2C+Okhla+Industrial+Area+Phase+I%2C+New+Delhi+110020" target="_blank" rel="noreferrer"><MapPin size={13}/><b className="nav-region">NEW DELHI · OKHLA</b><span>DSIDC Shed 178, Okhla Industrial Area Phase I, New Delhi 110020</span><ArrowUpRight size={12}/></a></div>
    <div className="nav-inner">
      <Link href="/" className="brand" aria-label="MANNATTEES home">
        <Image src="/mannattees-monogram.svg" alt="" width={54} height={36} priority/>
        <span>MANNATTEES</span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(([label,url])=><Link key={url} href={url}>{label}</Link>)}</nav>
      <a className="nav-cta" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="For orders, message us on WhatsApp at plus 91 97180 75073"><MessageCircle size={18}/><span className="nav-cta-copy"><b>FOR ORDER</b><small>+91 97180 75073</small></span><ArrowUpRight className="nav-cta-arrow" size={13}/></a>
      <button className="menu-btn" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div>
    {open&&<nav className="mobile-nav" aria-label="Mobile navigation">{links.map(([label,url])=><Link key={url} onClick={()=>setOpen(false)} href={url}>{label}<ArrowUpRight size={16}/></Link>)}<a onClick={()=>setOpen(false)} href={whatsappUrl} target="_blank" rel="noreferrer" className="mobile-cta"><MessageCircle size={18}/><span><b>FOR ORDER</b><small>+91 97180 75073</small></span><ArrowUpRight size={14}/></a></nav>}
    <style jsx>{`
      .nav{min-height:122px;position:sticky;top:0;z-index:40;background:rgba(245,242,235,.96);backdrop-filter:blur(14px);border-bottom:1px solid rgba(21,43,53,.12)}
      .nav-contact-strip{height:40px;padding:0 max(32px,calc((100% - 1320px)/2));display:flex;align-items:center;gap:12px;background:#152b35;color:#f5f2eb;border-bottom:1px solid rgba(245,242,235,.16)}
      .nav-contact-divider{height:16px;width:1px;background:rgba(245,242,235,.28);flex:none}
      .nav-call{height:28px;padding:0 11px;display:inline-flex;align-items:center;gap:7px;background:#e65332;color:#fff;font-size:9px;font-weight:700;letter-spacing:.13em;white-space:nowrap}
      .nav-region{font-size:8px;font-weight:700;letter-spacing:.12em;color:#d9cbb8;white-space:nowrap}.nav-phone{font-size:11px;font-weight:700;letter-spacing:.03em;color:#fff;white-space:nowrap}.nav-phone:hover{text-decoration:underline;text-underline-offset:3px}
      .nav-location{display:inline-flex;align-items:center;gap:8px;flex:1;min-width:0;color:#f2f0e9;font-size:11px;letter-spacing:.025em}.nav-location span{min-width:0}.nav-location svg{flex:none;color:#d9cbb8}.nav-location:hover span{text-decoration:underline;text-underline-offset:3px}
      .nav-inner{height:82px;width:min(1320px,calc(100% - 64px));margin:auto;display:flex;align-items:center;justify-content:space-between}
      .brand{font:800 21px/1 Manrope,sans-serif;letter-spacing:-.07em;display:flex;align-items:center;gap:8px;color:#152b35;white-space:nowrap}
      .brand :global(img){width:47px;height:34px;object-fit:contain}
      .desktop-nav{display:flex;gap:28px;align-items:center}
      .desktop-nav a{font-size:11px;color:#526066;transition:color .2s}
      .desktop-nav a:hover{color:#ad7957}
      .nav-cta{background:#152b35;color:#f5f2eb;padding:10px 13px;font-size:9px;font-weight:700;letter-spacing:.1em;display:flex;align-items:center;gap:9px;white-space:nowrap;transition:background .2s}
      .nav-cta>svg:first-child,.mobile-cta>svg:first-child{color:#49d486;flex:none}.nav-cta-copy,.mobile-cta span{display:grid;gap:3px}.nav-cta-copy small,.mobile-cta small{font-size:9px;letter-spacing:.02em;font-weight:500}.nav-cta-arrow{opacity:.75}
      .nav-cta:hover{background:#ad7957}
      .menu-btn{display:none;border:0;background:none;color:#152b35;cursor:pointer}
      .mobile-nav{display:none}
      @media(max-width:900px){
        .desktop-nav{display:none}.menu-btn{display:block}.nav-cta{margin-left:auto;margin-right:20px}
        .nav-contact-strip{padding:0 24px;gap:11px}.nav-location{font-size:10px}.nav-region{font-size:7px}
        .nav-inner{width:calc(100% - 40px)}
        .mobile-nav{position:absolute;display:flex;flex-direction:column;gap:0;top:122px;left:0;right:0;background:#152b35;color:#f5f2eb;padding:14px 24px 24px}
        .mobile-nav a{padding:17px 0;border-bottom:1px solid rgba(255,255,255,.15);display:flex;justify-content:space-between}
        .mobile-cta{font-size:10px;letter-spacing:.12em;font-weight:700;align-items:center!important;justify-content:flex-start!important;gap:12px}.mobile-cta>svg:last-child{margin-left:auto}.mobile-cta small{display:block;margin-top:4px}
      }
      @media(max-width:480px){.nav{min-height:132px}.nav-contact-strip{height:60px;padding:5px 16px;display:grid;grid-template-columns:auto 1fr;grid-template-rows:28px auto;align-content:center;gap:3px 10px}.nav-call{grid-column:1;grid-row:1}.nav-phone{grid-column:2;grid-row:1;font-size:12px}.nav-contact-divider{display:none}.nav-location{grid-column:1/-1;grid-row:2;font-size:9px;line-height:1.2;gap:6px;flex-wrap:wrap}.nav-region{font-size:7px}.nav-location span{max-width:none}.nav-location>svg:last-child{display:none}.nav-inner{height:72px;width:calc(100% - 32px)}.brand{font-size:18px;gap:5px}.brand :global(img){width:39px;height:29px}.nav-cta{font-size:8px;padding:12px;margin-right:12px}.mobile-nav{top:132px}}
    `}</style>
  </header>;
}
