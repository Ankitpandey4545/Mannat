import Image from 'next/image';
import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {Values} from '../../components/Site';

export const metadata={
  title:'About MANNATTEES | Custom Apparel & Garment Manufacturing',
  description:'Learn about MANNATTEES, a New Delhi apparel partner for custom T-shirts, polos, hoodies, uniforms and bulk garment requirements.',
};

export default function About(){
  return <main>
    <section className="subhero"><div className="wrap"><span className="eyebrow">MANNATTEES / ABOUT US</span><h1 className="display">Apparel made<br/><i>to bring people together.</i></h1><p>We help brands, teams and institutions shape apparel that feels considered, comfortable and true to them.</p><Link className="btn" href="/contact">TALK ABOUT YOUR REQUIREMENT <ArrowUpRight size={15}/></Link></div><div className="subhero-img"><Image src="https://images.unsplash.com/photo-1764298493231-59ae059cdc7e?auto=format&fit=crop&w=1700&q=85" alt="Garment making in a clothing workshop" fill priority sizes="100vw"/></div></section>
    <section className="about-seo section-pad"><div className="wrap about-seo-inner">
      <div className="about-seo-intro"><span className="eyebrow">APPAREL / PRINT / PRODUCTION</span><h2 className="display">Good clothing starts with a <i>clear brief.</i></h2><p>MANNATTEES works with businesses, event teams, schools and organizations to plan custom apparel and bulk clothing orders. From choosing the garment to discussing print and finish, we help you bring the details together in one place.</p></div>
      <article><h2>Cotton T-shirts and custom printing for everyday wear</h2><p>A well-made T-shirt should feel comfortable, hold its shape and give your design room to stand out. We help customers explore cotton T-shirts and other garment options for merchandise, teams, events and everyday brand wear. Share your artwork, preferred colors and use case, and we can discuss suitable printing and finishing choices for your order.</p></article>
      <article><h2>Bulk T-shirt orders for teams and businesses</h2><p>When apparel needs to work across a group, consistency matters. MANNATTEES supports bulk custom clothing requirements for companies, institutions, college events and community teams. We can discuss garment styles, branding details and quantities together, so the order is planned around how your people will wear it.</p></article>
      <article><h2>Polos, hoodies and sweatshirts made your way</h2><p>Different teams need different layers. Choose from polo T-shirts for a smart everyday look, relaxed T-shirts for merchandise, or hoodies and sweatshirts for comfortable layering. Bring your logo or creative direction and we’ll help talk through the garment and customization options that fit your brief.</p></article>
      <article><h2>Uniforms and coordinated institutional apparel</h2><p>Uniforms help create a shared identity across a school or organization. Our institutional range can include shirts, trousers, skirts, blazers, sweaters, ties and ID cards. We work through the requirements with you to build a coordinated apparel plan for your institution.</p></article>
      <article><h2>Visit or contact MANNATTEES in Okhla, New Delhi</h2><p>Our location is DSIDC Shed 178, Okhla Industrial Area Phase I, New Delhi 110020. Get in touch to discuss custom T-shirts, bulk apparel, printing or uniform requirements, and share the quantity and timeline you have in mind.</p><Link className="under-link" href="/contact">CONTACT OUR TEAM <ArrowUpRight size={15}/></Link></article>
    </div></section>
    <Values/>
  </main>;
}
