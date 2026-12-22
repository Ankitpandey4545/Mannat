import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollProgress from '../components/ScrollProgress';
import ContactAssistant from '../components/ContactAssistant';
export const metadata={title:'MANNATTEES — Thoughtfully Manufactured Clothing',description:'A garment manufacturing partner for institutions, businesses and brands. Custom uniforms, corporate wear and bulk apparel production.',openGraph:{title:'MANNATTEES — Thoughtfully Manufactured Clothing',description:'Custom garment manufacturing for institutions, businesses and brands.',type:'website'}};
export default function RootLayout({children}){return <html lang="en"><body><ScrollProgress/><Navbar/>{children}<Footer/><ContactAssistant/></body></html>}
