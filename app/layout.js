import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollProgress from '../components/ScrollProgress';
import ContactAssistant from '../components/ContactAssistant';
export const metadata={title:'MANNATTEES — Custom Apparel, Made Yours',description:'Custom T-shirts, team uniforms and branded apparel for businesses, events, institutions and brands.',openGraph:{title:'MANNATTEES — Custom Apparel, Made Yours',description:'Custom tees, uniforms and branded apparel made for your team, event or brand.',type:'website'}};
export default function RootLayout({children}){return <html lang="en"><body><ScrollProgress/><Navbar/>{children}<Footer/><ContactAssistant/></body></html>}
